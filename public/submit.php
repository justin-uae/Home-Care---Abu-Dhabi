<?php
// submit.php — Home Care - Abu Dhabi contact / enquiry form handler
//
// Lives in /public so `npm run build` copies it straight into /dist alongside
// the static site — upload the whole /dist folder to cPanel public_html and
// it lands at www.homecareabudhabi.com/submit.php automatically.
//
// Spam protection: honeypot field + per-IP rate limiting + Google reCAPTCHA v2
// ("I'm not a robot" checkbox).
//
// Before going live:
//   1. Create RECAPTCHA_SECRET_KEY in .env next to this file (see .env.example).
//   2. Set FROM_EMAIL to a real mailbox/alias on this cPanel account.
//   3. Confirm NOTIFY_EMAIL is where enquiries should land.

error_reporting(E_ALL);
ini_set('display_errors', '0'); // never show raw errors to the client
ini_set('log_errors', '1');
ini_set('error_log', __DIR__ . '/error.log');

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// ---- Bilingual response messages (matches the site's EN/AR language switcher) ----
$MESSAGES = [
    'no_data'            => ['en' => 'No data received', 'ar' => 'لم يتم استلام أي بيانات'],
    'thank_you'          => ['en' => 'Thank you.', 'ar' => 'شكرًا لكم.'],
    'rate_limited'       => ['en' => 'Too many requests. Please try again later or call us directly.', 'ar' => 'عدد كبير جدًا من الطلبات. يُرجى المحاولة لاحقًا أو الاتصال بنا مباشرة.'],
    'recaptcha_missing'  => ['en' => 'Please confirm you are not a robot.', 'ar' => 'يُرجى تأكيد أنكم لستم روبوتًا.'],
    'recaptcha_failed'   => ['en' => 'reCAPTCHA verification failed. Please try again.', 'ar' => 'فشل التحقق من reCAPTCHA. يُرجى المحاولة مرة أخرى.'],
    'name_required'      => ['en' => 'Name is required', 'ar' => 'الاسم مطلوب'],
    'telephone_required' => ['en' => 'Telephone number is required', 'ar' => 'رقم الهاتف مطلوب'],
    'invalid_email'      => ['en' => 'Invalid email address', 'ar' => 'البريد الإلكتروني غير صالح'],
    'name_length'        => ['en' => 'Name must be between 2 and 100 characters', 'ar' => 'يجب أن يتراوح الاسم بين 2 و100 حرف'],
    'privacy_required'   => ['en' => 'Please agree to the privacy notice', 'ar' => 'يُرجى الموافقة على إشعار الخصوصية'],
    'send_success'       => ['en' => 'Thank you. Your enquiry was received on %s and our team will contact you.', 'ar' => 'شكرًا لكم. تم استلام استفساركم بتاريخ %s وسيتواصل معكم فريقنا.'],
    'send_failed'        => ['en' => 'Failed to send your enquiry. Please try again or contact us directly at %s', 'ar' => 'تعذر إرسال استفساركم. يُرجى المحاولة مرة أخرى أو التواصل معنا مباشرة عبر %s'],
];

function msg(string $key, string $lang, ...$args): string
{
    global $MESSAGES;
    $template = $MESSAGES[$key][$lang] ?? $MESSAGES[$key]['en'];
    return $args ? vsprintf($template, $args) : $template;
}

// ---- Load .env (if present) into getenv() ----------------------------------
function load_env(string $path): void
{
    if (!is_file($path)) {
        return;
    }
    foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#') {
            continue;
        }
        $parts = explode('=', $line, 2);
        if (count($parts) !== 2) {
            continue;
        }
        $key = trim($parts[0]);
        $value = trim($parts[1], " \t\n\r\0\x0B\"'");
        if ($key !== '' && getenv($key) === false) {
            putenv("{$key}={$value}");
        }
    }
}
load_env(__DIR__ . '/.env');

// ---- Configuration ---------------------------------------------------------
define('NOTIFY_EMAIL', getenv('NOTIFY_EMAIL') ?: 'contact@homecareabudhabi.com');
define('FROM_EMAIL', getenv('FROM_EMAIL') ?: 'noreply@homecareabudhabi.com'); // must be a real mailbox/alias on this cPanel account
define('SITE_NAME', 'Home Care - Abu Dhabi');
define('SITE_DOMAIN', 'www.homecareabudhabi.com');
define('RECAPTCHA_SECRET_KEY', getenv('RECAPTCHA_SECRET_KEY') ?: '6Lck33ItAAAAAJTPMuFV6xLsfx3oZJ0w3rAA9myT');

// ---- Parse input ------------------------------------------------------------
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => msg('no_data', 'en')]);
    exit();
}

$LANG = (isset($data['lang']) && $data['lang'] === 'ar') ? 'ar' : 'en';

// ---- Honeypot: hidden field with a name that has no meaning to browser
// autofill (deliberately avoiding recognized fields like "company", which
// Chrome will silently autofill even with autocomplete="off"). Real users
// never fill it in; bots that blindly fill every field do.
if (!empty($data['hp_field'])) {
    echo json_encode(['success' => true, 'message' => msg('thank_you', $LANG)]);
    exit();
}

// ---- Basic per-IP rate limiting (5 submissions / 10 minutes) ---------------
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/hcad_enquiry_' . md5($ip) . '.json';
$window = 600;
$maxRequests = 5;
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string) file_get_contents($rateFile), true);
    $hits = is_array($decoded) ? $decoded : [];
}
$hits = array_values(array_filter($hits, static fn($t) => is_int($t) && $t > $now - $window));
if (count($hits) >= $maxRequests) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => msg('rate_limited', $LANG)]);
    exit();
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits));

// ---- Verify Google reCAPTCHA v2 ---------------------------------------------
if (RECAPTCHA_SECRET_KEY !== '') {
    $token = is_string($data['recaptchaToken'] ?? null) ? $data['recaptchaToken'] : '';
    if ($token === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => msg('recaptcha_missing', $LANG)]);
        exit();
    }

    $verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
    $verifyBody = http_build_query([
        'secret'   => RECAPTCHA_SECRET_KEY,
        'response' => $token,
        'remoteip' => $ip,
    ]);

    $ch = curl_init($verifyUrl);
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $verifyBody,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 10,
    ]);
    $verifyResponse = curl_exec($ch);
    curl_close($ch);

    $verify = $verifyResponse ? json_decode($verifyResponse, true) : null;
    if (!is_array($verify) || empty($verify['success'])) {
        error_log('reCAPTCHA verification failed: ' . ($verifyResponse ?: 'no response'));
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => msg('recaptcha_failed', $LANG)]);
        exit();
    }
}

// ---- Sanitize helpers --------------------------------------------------------
function clean_field($value, int $max = 500): string
{
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\r\n]+/', ' ', $value) ?? ''; // block header-injection via any field
    return function_exists('mb_substr')
        ? mb_substr(trim(strip_tags($value)), 0, $max)
        : substr(trim(strip_tags($value)), 0, $max);
}

function to_bool($value): bool
{
    return $value === true || $value === 'on' || $value === '1' || $value === 1 || $value === 'true';
}

$fields = [
    'name'      => clean_field($data['name'] ?? '', 100),
    'email'     => filter_var(trim((string) ($data['email'] ?? '')), FILTER_SANITIZE_EMAIL),
    'telephone' => clean_field($data['telephone'] ?? '', 60),
    'area'      => clean_field($data['area'] ?? '', 150),
    'service'   => clean_field($data['service'] ?? '', 100),
    'message'   => clean_field($data['message'] ?? '', 2000),
    'privacy'   => to_bool($data['privacy'] ?? false),
];

// ---- Validation ---------------------------------------------------------------
$required = [
    'name'      => 'name_required',
    'telephone' => 'telephone_required',
];

foreach ($required as $key => $msgKey) {
    if ($fields[$key] === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => msg($msgKey, $LANG)]);
        exit();
    }
}

if ($fields['email'] !== '' && !filter_var($fields['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => msg('invalid_email', $LANG)]);
    exit();
}

if (strlen($fields['name']) < 2 || strlen($fields['name']) > 100) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => msg('name_length', $LANG)]);
    exit();
}

if (!$fields['privacy']) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => msg('privacy_required', $LANG)]);
    exit();
}

// ---- Build email ------------------------------------------------------------------
// e.g. "3rd August Monday 2026"
$submittedDate = date('jS F l Y') . ' at ' . date('g:i a');

// Localized date shown back to the visitor in the JSON response (the email above always stays in English).
function localized_submitted_date(string $lang): string
{
    if ($lang !== 'ar') {
        return date('jS F l Y');
    }
    $monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    $daysAr = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    $day = (int) date('j');
    $month = $monthsAr[(int) date('n') - 1];
    $weekday = $daysAr[(int) date('w')];
    $year = date('Y');
    return "{$day} {$month} {$weekday} {$year}";
}
$localizedDate = localized_submitted_date($LANG);
$ipAddress = $ip;
$userAgent = isset($_SERVER['HTTP_USER_AGENT']) ? htmlspecialchars($_SERVER['HTTP_USER_AGENT'], ENT_QUOTES, 'UTF-8') : 'Unknown';

$rows = [
    'Name'               => $fields['name'],
    'Email'              => $fields['email'] !== '' ? $fields['email'] : 'Not provided',
    'Telephone'          => $fields['telephone'],
    'Area in Abu Dhabi'  => $fields['area'] !== '' ? $fields['area'] : 'Not provided',
    'Type of support'    => $fields['service'] !== '' ? $fields['service'] : 'Not specified',
];

$rowsHtml = '';
foreach ($rows as $label => $value) {
    $rowsHtml .= "
            <div class='field'>
                <span class='label'>" . htmlspecialchars($label, ENT_QUOTES, 'UTF-8') . "</span>
                <div class='value'>" . htmlspecialchars($value, ENT_QUOTES, 'UTF-8') . '</div>
            </div>';
}

$messageHtml = $fields['message'] !== ''
    ? "
            <div class='field'>
                <span class='label'>What help is required</span>
                <div class='value message-value'>" . nl2br(htmlspecialchars($fields['message'], ENT_QUOTES, 'UTF-8')) . '</div>
            </div>'
    : '';

$subjectName = str_replace(["\r", "\n"], '', $fields['name']);
$subject = SITE_NAME . ' - New enquiry from ' . $subjectName;

// HTML email body
$emailBody = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            line-height: 1.6;
            color: #352b39;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
        }
        .container {
            max-width: 640px;
            margin: 20px auto;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #52375b 0%, #6f4d78 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 22px;
            font-weight: bold;
        }
        .content {
            padding: 30px;
        }
        .field {
            margin-bottom: 18px;
            border-bottom: 1px solid #e5e7eb;
            padding-bottom: 18px;
        }
        .field:last-child {
            border-bottom: none;
            padding-bottom: 0;
        }
        .label {
            font-weight: 700;
            color: #6f4d78;
            text-transform: uppercase;
            font-size: 11px;
            letter-spacing: 0.5px;
            margin-bottom: 6px;
            display: block;
        }
        .value {
            background: #f9fafb;
            padding: 10px 14px;
            border-radius: 8px;
            border-left: 4px solid #c9848f;
            color: #1f2937;
            word-wrap: break-word;
        }
        .message-value {
            white-space: pre-wrap;
        }
        .footer {
            background: #3f3045;
            color: #d5c9d8;
            padding: 20px;
            text-align: center;
            font-size: 12px;
        }
        .footer p { margin: 4px 0; }
        .metadata { font-size: 11px; color: #b3a6b6; margin-top: 5px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1>New Enquiry</h1>
        </div>
        <div class='content'>
            {$rowsHtml}
            {$messageHtml}
            <div class='field'>
                <span class='label'>Submission details</span>
                <div class='value'>
                    <strong>Date:</strong> {$submittedDate}<br>
                    <div class='metadata'>
                        <strong>IP Address:</strong> {$ipAddress}<br>
                        <strong>User Agent:</strong> {$userAgent}
                    </div>
                </div>
            </div>
        </div>
        <div class='footer'>
            <p><strong>" . SITE_NAME . "</strong></p>
            <p><a href='https://" . SITE_DOMAIN . "' style='color:#c9848f;text-decoration:none;'>" . SITE_DOMAIN . "</a></p>
            <p style='margin-top:12px;font-size:11px;'>Reply directly to this email to respond to {$fields['name']}.</p>
        </div>
    </div>
</body>
</html>
";

// ---- Email headers ----------------------------------------------------------------
$headers = 'MIME-Version: 1.0' . "\r\n";
$headers .= 'Content-type: text/html; charset=UTF-8' . "\r\n";
$headers .= 'From: ' . SITE_NAME . ' <' . FROM_EMAIL . '>' . "\r\n";
if ($fields['email'] !== '') {
    $headers .= 'Reply-To: ' . $fields['name'] . ' <' . $fields['email'] . '>' . "\r\n";
}
$headers .= 'X-Mailer: PHP/' . phpversion() . "\r\n";
$headers .= 'X-Priority: 3' . "\r\n";

// ---- Send mail -----------------------------------------------------------------------
$mailSent = @mail(NOTIFY_EMAIL, $subject, $emailBody, $headers);

if ($mailSent) {
    error_log("Enquiry submitted successfully from: {$fields['name']} ({$fields['telephone']})");
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => msg('send_success', $LANG, $localizedDate),
    ]);
} else {
    error_log("Failed to send enquiry email from: {$fields['name']} ({$fields['telephone']})");
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => msg('send_failed', $LANG, NOTIFY_EMAIL),
    ]);
}
