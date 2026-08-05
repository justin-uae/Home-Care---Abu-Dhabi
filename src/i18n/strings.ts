export type Lang = "en" | "ar";

export const kindLabel: Record<Lang, Record<string, string>> = {
  en: {
    service: "Service",
    keyword: "Guide",
    guide: "Guide",
    location: "Location",
    resource: "Resource",
    faq: "FAQ",
  },
  ar: {
    service: "خدمة",
    keyword: "دليل",
    guide: "دليل",
    location: "منطقة",
    resource: "مصدر",
    faq: "سؤال شائع",
  },
};

export const strings = {
  en: {
    tagline: "Care that feels like family",
    address: "Khalidiya Towers - Mezzanine Floor شارع الفَسكَر - Al Bateen - W10 - Abu Dhabi",
    nav: {
      home: "Home",
      services: "Services",
      guides: "Guides",
      locations: "Locations",
      resources: "Resources",
      about: "About",
      contact: "Contact",
    },
    header: {
      notice: "Non-medical home care and companionship. We do not provide nursing or clinical treatment.",
      switchTo: "العربية",
    },
    whatsapp: {
      label: "Chat on WhatsApp",
      prefill: "Hello, I would like to ask about home care services in Abu Dhabi.",
      cta: "WhatsApp",
    },
    footer: {
      description: "Non-medical companionship and practical support for individuals and families at home.",
      disclaimer: "We do not provide nursing, diagnosis, medication administration or medical treatment.",
      explore: "Explore",
      contact: "Contact",
      copyright: "© 2026 Home Care - Abu Dhabi",
      privacy: "Privacy",
      terms: "Terms",
    },
    form: {
      heading: "Tell us what support you need",
      name: "Name",
      telephone: "Telephone",
      searchCountry: "Search country or code",
      email: "Email",
      area: "Area in Abu Dhabi",
      service: "Type of support",
      serviceDefault: "Select the type of support",
      serviceOptions: ["Elderly companionship", "Home assistance", "Disability support", "Daily living help", "Family respite support"],
      message: "What help is required?",
      consentPrefix: "I agree to the ",
      consentLink: "privacy notice",
      consentSuffix: ".",
      send: "Send enquiry",
      sending: "Sending…",
      fine: "Please do not send medical records through this form.",
      errPrivacy: "Please agree to the privacy notice before sending your enquiry.",
      errRecaptcha: "Please confirm you are not a robot.",
      errGeneric: "Something went wrong. Please try again or contact us directly.",
      errNetwork: "Could not send your enquiry. Please check your connection and try again.",
      successFallback: (date: string) => `Thank you. Your enquiry was received on ${date}.`,
    },
    contentPage: {
      understanding: "Understanding the support",
      scopeTitle: "Non-medical service scope",
      scopeBody: "Home Care - Abu Dhabi does not provide nursing, clinical assessment, diagnosis, treatment, medication administration or medical procedures. Contact a licensed healthcare provider when clinical care is required.",
      questions: "Questions families ask",
      notFound: "Page not found",
      returnHome: "Return home",
      contact: "Contact",
      whatsapp: "WhatsApp",
    },
    listing: {
      eyebrow: "Home Care - Abu Dhabi",
      intro: "Clear information about non-medical support at home.",
      readPage: "Read page",
      titles: {
        service: "Home care services",
        guide: "Home care guides",
        location: "Areas we cover",
        resource: "Home care resources",
      } as Record<string, string>,
    },
    home: {
      eyebrow: "Non-medical home care in Abu Dhabi",
      h1: "Practical support and companionship at home",
      intro: "Home Care - Abu Dhabi helps older adults, disabled people and families with everyday non-medical support in their own homes.",
      viewServices: "View services",
      contactWhatsapp: "Contact on WhatsApp",
      checks: [
        "Clear non-medical service scope",
        "Support based on household routines",
        "Contact by phone, email or WhatsApp",
      ],
      heroAlt: "A carer visiting an Emirati family at home in Abu Dhabi, sharing conversation and company",
      cards: [
        ["Elderly companionship", "Conversation, shared activities and regular social contact.", "elderly-companionship"],
        ["Home assistance", "Help with meals, errands and household routines.", "home-assistance"],
        ["Disability support", "Practical support shaped around the person’s routine.", "disability-support"],
        ["Daily living help", "Help with ordinary tasks that form part of daily life.", "daily-living-help"],
        ["Family respite", "Temporary support for relatives and family carers.", "family-respite-support"],
      ] as [string, string, string][],
      provideEyebrow: "What we provide",
      provideH2: "Help with everyday home life",
      provideP1: "The service is for people who need company, supervision or practical assistance. It can cover conversation, hobbies, shopping, meal preparation, household organisation and support with an established routine.",
      provideP2: "It does not include nursing, medical assessment, treatment, injections or medication administration.",
      provideLink: "Read about the difference between home care and nursing care",
      areaEyebrow: "Abu Dhabi coverage",
      areaH2: "Local pages for the areas families search",
      areaP: "The website includes dedicated information for Al Reem Island, Khalifa City, Al Raha Beach, Saadiyat Island, Yas Island and other communities.",
      areaCta: "See location pages",
    },
    about: {
      eyebrow: "About",
      h1: "About Home Care - Abu Dhabi",
      intro: "We provide non-medical companionship and practical assistance in the home.",
      h2a: "A clear scope of support",
      p1: "The service covers everyday help such as companionship, errands, meal preparation, household routines and disability support.",
      p2: "We do not provide nursing, diagnosis, treatment, medication administration or medical procedures. Families who need clinical care should contact a licensed healthcare provider.",
      h2b: "Support shaped around the household",
      p3: "Each enquiry starts with the person’s routine and the tasks the family wants help with. Clear information helps everyone understand the arrangement.",
    },
    contact: {
      eyebrow: "Contact",
      h1: "Contact Home Care - Abu Dhabi",
      intro: "Tell us who needs support, the area and the type of everyday help required.",
      detailsTitle: "Contact details",
      telephone: "Telephone:",
      whatsapp: "WhatsApp:",
      email: "Email:",
      address: "Address:",
      beforeTitle: "Before you contact us",
      beforeP: "Please explain the type of support, the Abu Dhabi location and the main household routine. Do not send private medical records through the website.",
    },
    legal: {
      privacyTitle: "Privacy policy",
      termsTitle: "Terms and conditions",
      lastUpdated: "Last updated: 3 August 2026",
      privacy: {
        intro: "This Privacy Policy explains how Home Care - Abu Dhabi (“we”, “us”, “our”) collects, uses, discloses and protects personal information when you visit homecareabudhabi.com (the “website”) or submit an enquiry through it. This website provides general information about non-medical home support in Abu Dhabi and does not provide medical advice.",
        sections: [
          {
            h2: "Information we collect",
            body: [
              "When you complete the enquiry form we collect the information you provide, which may include your name, telephone number, email address, the area in Abu Dhabi where support is needed, the type of support you are enquiring about and any additional details you choose to share.",
              "We also automatically record your IP address, browser and device information (user agent) and the date and time of submission, for security and spam-prevention purposes.",
            ],
          },
          {
            h2: "How we use your information",
            body: [
              "We use the information you submit to respond to your enquiry and discuss the support you need, to arrange and coordinate non-medical home care where agreed, to keep a record of enquiries and communications, to detect and prevent spam, abuse and fraudulent submissions, and to comply with our legal obligations.",
            ],
          },
          {
            h2: "Legal basis for processing",
            body: [
              "We process personal information on the basis of your consent when you submit the enquiry form, and our legitimate interest in responding to enquiries and operating the website, in line with UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data and other applicable UAE legislation.",
            ],
          },
          {
            h2: "Google reCAPTCHA",
            body: [
              "Our enquiry form uses Google reCAPTCHA to help prevent automated and fraudulent submissions. reCAPTCHA may collect information such as your IP address and interactions with our website, and is subject to Google's own Privacy Policy and Terms of Service.",
            ],
          },
          {
            h2: "Sharing your information",
            body: [
              "We do not sell your personal information. We may share the information you provide with carers or team members directly involved in arranging or delivering the support you request, and with service providers who help us operate the website or process email (such as our hosting provider), acting on our instructions.",
              "We may also disclose information where required by UAE law or a valid request from a competent authority.",
            ],
          },
          {
            h2: "Data retention",
            body: [
              "We retain enquiry information for as long as reasonably necessary to respond to your enquiry, arrange any agreed support and maintain records for legal, accounting or administrative purposes, after which it is deleted or anonymised.",
            ],
          },
          {
            h2: "Data security",
            body: [
              "We take reasonable technical and organisational measures to protect the information you submit, including rate-limiting and spam-filtering on the enquiry form. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
            ],
          },
          {
            h2: "Sensitive and medical information",
            body: [
              "Please do not submit medical records, clinical history or other highly sensitive personal information through the website. Home Care - Abu Dhabi provides non-medical support only; if a health or clinical matter needs to be discussed, please contact us directly by phone so it is not recorded in writing on the website.",
            ],
          },
          {
            h2: "Your rights",
            body: [
              "Subject to applicable UAE law, you may request access to, correction of, or deletion of the personal information we hold about you, or object to or restrict certain processing. To exercise these rights, contact us using the details below.",
            ],
          },
          {
            h2: "Children's privacy",
            body: [
              "This website is intended for use by adults arranging support for themselves or a family member. We do not knowingly collect personal information directly from children.",
            ],
          },
          {
            h2: "Changes to this policy",
            body: [
              "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The updated version will be posted on this page with a revised effective date.",
            ],
          },
          {
            h2: "Contact us",
            body: [
              "If you have questions about this Privacy Policy or how your information is handled, contact us at contact@homecareabudhabi.com or +971 54 352 3787.",
            ],
          },
        ],
      },
      terms: {
        intro: "By accessing or using homecareabudhabi.com (the “website”) or submitting an enquiry through it, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the website.",
        sections: [
          {
            h2: "About our service",
            body: [
              "Home Care - Abu Dhabi provides non-medical home care, companionship and practical support for individuals and families in Abu Dhabi, including services such as elderly companionship, home assistance, disability support, daily living help and family respite support.",
              "These Terms apply to your use of the website; specific arrangements for support are agreed separately and directly with our team.",
            ],
          },
          {
            h2: "Non-medical scope",
            body: [
              "Our service is strictly non-medical. We do not provide nursing, clinical assessment, diagnosis, treatment, medication administration, injections, wound care or any other medical or clinical procedure.",
              "If you or the person you are enquiring for requires clinical or medical care, please contact a licensed healthcare provider or, in an emergency, call 998 (Ambulance) or 999 (Police) in the UAE.",
            ],
          },
          {
            h2: "Enquiries and arranging support",
            body: [
              "Submitting the enquiry form is a request for information and does not create a binding booking or contract. Availability, service scope, schedule and fees are confirmed separately and directly between you and Home Care - Abu Dhabi before any support begins.",
            ],
          },
          {
            h2: "Accuracy of information",
            body: [
              "You agree to provide accurate, current and complete information when submitting an enquiry, including the needs of the person requiring support, the area in Abu Dhabi and any household information relevant to safely arranging assistance.",
            ],
          },
          {
            h2: "Client responsibilities",
            body: [
              "Where support is arranged, you agree to provide a safe environment for our team, to disclose any relevant risks or household rules in advance, and to treat carers with courtesy and respect.",
            ],
          },
          {
            h2: "Fees and payment",
            body: [
              "Fees for any agreed support are communicated and agreed directly with you before support begins and are not published on this website. Payment terms will be set out separately.",
            ],
          },
          {
            h2: "Cancellation",
            body: [
              "Cancellation or rescheduling of agreed support should be arranged directly with our team with as much notice as possible. Specific cancellation terms will be confirmed as part of your service agreement.",
            ],
          },
          {
            h2: "Website use",
            body: [
              "You agree not to misuse the website, including by submitting false, fraudulent or malicious information, attempting to interfere with its operation or security, or using automated tools to access or scrape the website without our permission.",
            ],
          },
          {
            h2: "Intellectual property",
            body: [
              "All content on this website, including text, images and design, is owned by or licensed to Home Care - Abu Dhabi and may not be copied, reproduced or used without our prior written consent, except as necessary to view the website in a standard web browser.",
            ],
          },
          {
            h2: "Limitation of liability",
            body: [
              "To the extent permitted by UAE law, Home Care - Abu Dhabi is not liable for any indirect, incidental or consequential loss arising from your use of the website. Nothing in these Terms limits liability that cannot be excluded under UAE law.",
            ],
          },
          {
            h2: "Governing law",
            body: [
              "These Terms are governed by the laws of the United Arab Emirates and the applicable laws of the Emirate of Abu Dhabi. Any disputes will be subject to the exclusive jurisdiction of the competent courts of Abu Dhabi.",
            ],
          },
          {
            h2: "Changes to these terms",
            body: [
              "We may update these Terms from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised Terms.",
            ],
          },
          {
            h2: "Contact us",
            body: [
              "Questions about these Terms can be sent to contact@homecareabudhabi.com or +971 54 352 3787.",
            ],
          },
        ],
      },
    },
    services: {
      h1: "Non-medical home care services",
      intro: "Flexible support for individuals and families across Abu Dhabi, delivered with dignity, patience and respect.",
      categories: [
        ["Elderly companionship", ["Conversation and social visits", "Accompanied walks and outings", "Hobbies, reading and games", "Appointment accompaniment"]],
        ["Home assistance", ["Light housekeeping", "Laundry and home organisation", "Shopping and errands", "General household support"]],
        ["Disability support", ["Routine and independence support", "Community participation", "Mobility assistance", "Companionship and respite"]],
        ["Home support", ["In-home supervision", "Play and activities", "Meal and bedtime routines", "Flexible family support"]],
        ["Daily living help", ["Routine reminders", "Dressing and grooming assistance", "Meal preparation", "Support around the home"]],
        ["Food and errands", ["Simple meal preparation", "Grocery shopping", "Collection of essentials", "Kitchen tidy-up"]],
      ] as [string, string[]][],
      excludedTitle: "Services we do not provide",
      excludedBody: "Medical nursing, injections, wound care, clinical assessments, catheter care, medication administration, physiotherapy or emergency medical treatment. Clients requiring clinical care should use an appropriately licensed healthcare provider.",
      formEyebrow: "Tell us what support you need",
      formP: "We will discuss the person’s routine, preferred schedule, location and the practical tasks they need help with.",
    },
  },
  ar: {
    tagline: "رعاية تشعركم بدفء العائلة",
    address: "Khalidiya Towers - Mezzanine Floor شارع الفَسكَر - Al Bateen - W10 - Abu Dhabi",
    nav: {
      home: "الرئيسية",
      services: "الخدمات",
      guides: "الأدلة",
      locations: "المواقع",
      resources: "الموارد",
      about: "من نحن",
      contact: "تواصل معنا",
    },
    header: {
      notice: "رعاية منزلية ومرافقة غير طبية. نحن لا نقدم التمريض أو العلاج السريري.",
      switchTo: "English",
    },
    whatsapp: {
      label: "الدردشة عبر واتساب",
      prefill: "مرحبًا، أرغب في الاستفسار عن خدمات الرعاية المنزلية في أبوظبي.",
      cta: "واتساب",
    },
    footer: {
      description: "مرافقة ودعم عملي غير طبي للأفراد والعائلات في المنزل.",
      disclaimer: "نحن لا نقدم التمريض أو التشخيص أو إعطاء الأدوية أو العلاج الطبي.",
      explore: "استكشف",
      contact: "تواصل معنا",
      copyright: "جميع الحقوق محفوظة © 2026 Home Care - Abu Dhabi",
      privacy: "الخصوصية",
      terms: "الشروط",
    },
    form: {
      heading: "أخبرونا بالدعم الذي تحتاجونه",
      name: "الاسم",
      telephone: "الهاتف",
      searchCountry: "ابحث عن الدولة أو الرمز",
      email: "البريد الإلكتروني",
      area: "المنطقة في أبوظبي",
      service: "نوع الدعم",
      serviceDefault: "اختر نوع الدعم",
      serviceOptions: ["رفقة كبار السن", "المساعدة المنزلية", "دعم ذوي الإعاقة", "المساعدة في الحياة اليومية", "دعم الراحة للعائلة"],
      message: "ما المساعدة المطلوبة؟",
      consentPrefix: "أوافق على ",
      consentLink: "إشعار الخصوصية",
      consentSuffix: ".",
      send: "إرسال الاستفسار",
      sending: "جارٍ الإرسال…",
      fine: "يُرجى عدم إرسال السجلات الطبية عبر هذا النموذج.",
      errPrivacy: "يُرجى الموافقة على إشعار الخصوصية قبل إرسال استفساركم.",
      errRecaptcha: "يُرجى تأكيد أنكم لستم روبوتًا.",
      errGeneric: "حدث خطأ ما. يُرجى المحاولة مرة أخرى أو التواصل معنا مباشرة.",
      errNetwork: "تعذر إرسال استفساركم. يُرجى التحقق من الاتصال والمحاولة مرة أخرى.",
      successFallback: (date: string) => `شكرًا لكم. تم استلام استفساركم بتاريخ ${date}.`,
    },
    contentPage: {
      understanding: "معلومات عن الدعم",
      scopeTitle: "نطاق الخدمة غير الطبية",
      scopeBody: "لا تقدم Home Care - Abu Dhabi التمريض أو التشخيص أو العلاج أو إعطاء الأدوية أو الإجراءات الطبية. تواصلوا مع مقدم رعاية صحية مرخص عند الحاجة إلى رعاية سريرية.",
      questions: "أسئلة شائعة",
      notFound: "الصفحة غير موجودة",
      returnHome: "العودة إلى الصفحة الرئيسية",
      contact: "تواصل معنا",
      whatsapp: "واتساب",
    },
    listing: {
      eyebrow: "Home Care - Abu Dhabi",
      intro: "معلومات واضحة حول الدعم غير الطبي في المنزل.",
      readPage: "قراءة الصفحة",
      titles: {
        service: "خدمات الرعاية المنزلية",
        guide: "أدلة الرعاية المنزلية",
        location: "المناطق التي نغطيها",
        resource: "مصادر الرعاية المنزلية",
      } as Record<string, string>,
    },
    home: {
      eyebrow: "رعاية منزلية غير طبية في أبوظبي",
      h1: "دعم عملي ومرافقة في المنزل",
      intro: "تساعد Home Care - Abu Dhabi كبار السن وذوي الإعاقة والعائلات من خلال دعم غير طبي يومي داخل منازلهم.",
      viewServices: "عرض الخدمات",
      contactWhatsapp: "تواصل عبر واتساب",
      checks: [
        "نطاق خدمة غير طبية واضح",
        "دعم يستند إلى روتين المنزل",
        "تواصل عبر الهاتف أو البريد الإلكتروني أو واتساب",
      ],
      heroAlt: "مقدم رعاية يزور عائلة إماراتية في منزلها بأبوظبي، في جو من الحديث والرفقة",
      cards: [
        ["رفقة كبار السن", "محادثة منتظمة وأنشطة مشتركة وتواصل اجتماعي دائم.", "elderly-companionship"],
        ["المساعدة المنزلية", "المساعدة في الوجبات والمهام الخارجية والروتين المنزلي.", "home-assistance"],
        ["دعم ذوي الإعاقة", "دعم عملي يتشكل حسب روتين الشخص.", "disability-support"],
        ["المساعدة في الحياة اليومية", "المساعدة في المهام العادية التي تشكل جزءًا من الحياة اليومية.", "daily-living-help"],
        ["دعم الراحة للعائلة", "دعم مؤقت للأقارب ومقدمي الرعاية العائليين.", "family-respite-support"],
      ] as [string, string, string][],
      provideEyebrow: "ما نقدمه",
      provideH2: "المساعدة في الحياة اليومية",
      provideP1: "هذه الخدمة مخصصة للأشخاص الذين يحتاجون إلى رفقة أو إشراف أو مساعدة عملية. يمكن أن تشمل المحادثة والهوايات والتسوق وإعداد الوجبات وتنظيم المنزل ودعم الروتين المعتاد.",
      provideP2: "لا تشمل الخدمة التمريض أو التقييم الطبي أو العلاج أو الحقن أو إعطاء الأدوية.",
      provideLink: "اقرأ عن الفرق بين الرعاية المنزلية والرعاية التمريضية",
      areaEyebrow: "التغطية في أبوظبي",
      areaH2: "صفحات محلية للمناطق التي تبحث عنها العائلات",
      areaP: "يتضمن الموقع معلومات مخصصة لجزيرة الريم ومدينة خليفة وشاطئ الراحة وجزيرة السعديات وجزيرة ياس ومجتمعات أخرى.",
      areaCta: "عرض صفحات المناطق",
    },
    about: {
      eyebrow: "من نحن",
      h1: "عن Home Care - Abu Dhabi",
      intro: "نقدم مرافقة ومساعدة عملية غير طبية في المنزل.",
      h2a: "نطاق واضح للدعم",
      p1: "تشمل الخدمة المساعدة اليومية مثل المرافقة والمهام الخارجية وإعداد الوجبات والروتين المنزلي ودعم ذوي الإعاقة.",
      p2: "لا نقدم التمريض أو التشخيص أو العلاج أو إعطاء الأدوية أو أي إجراءات طبية. على العائلات التي تحتاج إلى رعاية سريرية التواصل مع مقدم رعاية صحية مرخص.",
      h2b: "دعم يتشكل حسب احتياجات المنزل",
      p3: "يبدأ كل استفسار بروتين الشخص والمهام التي تريد العائلة المساعدة فيها. تساعد المعلومات الواضحة الجميع على فهم الترتيب.",
    },
    contact: {
      eyebrow: "تواصل معنا",
      h1: "تواصلوا مع Home Care - Abu Dhabi",
      intro: "أخبرونا من يحتاج إلى الدعم، والمنطقة، ونوع المساعدة اليومية المطلوبة.",
      detailsTitle: "معلومات التواصل",
      telephone: "الهاتف:",
      whatsapp: "واتساب:",
      email: "البريد الإلكتروني:",
      address: "العنوان:",
      beforeTitle: "قبل التواصل معنا",
      beforeP: "يُرجى توضيح نوع الدعم، والمنطقة في أبوظبي، والروتين الأساسي للمنزل. لا تُرسلوا سجلات طبية خاصة عبر الموقع.",
    },
    legal: {
      privacyTitle: "سياسة الخصوصية",
      termsTitle: "الشروط والأحكام",
      lastUpdated: "آخر تحديث: 3 أغسطس 2026",
      privacy: {
        intro: "توضح سياسة الخصوصية هذه كيفية قيام Home Care - Abu Dhabi (“نحن” أو “لنا”) بجمع المعلومات الشخصية واستخدامها والكشف عنها وحمايتها عند زيارتكم لموقع homecareabudhabi.com (“الموقع”) أو إرسال استفسار عبره. يقدم هذا الموقع معلومات عامة حول الدعم المنزلي غير الطبي في أبوظبي ولا يقدم استشارات طبية.",
        sections: [
          {
            h2: "المعلومات التي نجمعها",
            body: [
              "عند تعبئة نموذج الاستفسار، نقوم بجمع المعلومات التي تقدمونها، والتي قد تشمل الاسم ورقم الهاتف والبريد الإلكتروني والمنطقة في أبوظبي التي يُطلب فيها الدعم ونوع الدعم المطلوب وأي تفاصيل إضافية ترغبون بمشاركتها.",
              "كما نسجل تلقائيًا عنوان IP ومعلومات المتصفح والجهاز وتاريخ ووقت الإرسال، لأغراض الأمان ومنع الرسائل غير المرغوب فيها.",
            ],
          },
          {
            h2: "كيف نستخدم معلوماتكم",
            body: [
              "نستخدم المعلومات التي تُرسلونها للرد على استفساركم ومناقشة الدعم المطلوب، ولترتيب وتنسيق الرعاية المنزلية غير الطبية عند الاتفاق عليها، وللاحتفاظ بسجل للاستفسارات والمراسلات، ولاكتشاف الرسائل غير المرغوب فيها ومحاولات الاحتيال ومنعها، وللامتثال لالتزاماتنا القانونية.",
            ],
          },
          {
            h2: "الأساس القانوني للمعالجة",
            body: [
              "نعالج المعلومات الشخصية استنادًا إلى موافقتكم عند إرسال نموذج الاستفسار، وإلى مصلحتنا المشروعة في الرد على الاستفسارات وتشغيل الموقع، بما يتوافق مع المرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن حماية البيانات الشخصية والتشريعات الإماراتية الأخرى المعمول بها.",
            ],
          },
          {
            h2: "خدمة Google reCAPTCHA",
            body: [
              "يستخدم نموذج الاستفسار خدمة Google reCAPTCHA للمساعدة في منع الإرسال الآلي أو الاحتيالي. قد تجمع reCAPTCHA معلومات مثل عنوان IP وتفاعلكم مع الموقع، وهي خاضعة لسياسة الخصوصية وشروط الخدمة الخاصة بـ Google.",
            ],
          },
          {
            h2: "مشاركة معلوماتكم",
            body: [
              "نحن لا نبيع معلوماتكم الشخصية. قد نشارك المعلومات التي تقدمونها مع مقدمي الرعاية أو أعضاء الفريق المعنيين مباشرة بترتيب أو تقديم الدعم الذي تطلبونه، ومع مزودي الخدمات الذين يساعدوننا في تشغيل الموقع أو معالجة البريد الإلكتروني (مثل مزود الاستضافة)، ممن يعملون بموجب تعليماتنا.",
              "قد نكشف أيضًا عن المعلومات عند الطلب بموجب القانون الإماراتي أو طلب صادر عن جهة مختصة.",
            ],
          },
          {
            h2: "الاحتفاظ بالبيانات",
            body: [
              "نحتفظ بمعلومات الاستفسارات للمدة اللازمة بشكل معقول للرد على استفساركم وترتيب أي دعم متفق عليه والاحتفاظ بالسجلات لأغراض قانونية أو محاسبية أو إدارية، ثم يتم حذفها أو إخفاء هويتها بعد ذلك.",
            ],
          },
          {
            h2: "أمن البيانات",
            body: [
              "نتخذ تدابير تقنية وتنظيمية معقولة لحماية المعلومات التي تُرسلونها، بما في ذلك تحديد معدل الطلبات وتصفية الرسائل غير المرغوب فيها في نموذج الاستفسار. لا توجد وسيلة نقل أو تخزين آمنة تمامًا، ولا يمكننا ضمان الأمان المطلق.",
            ],
          },
          {
            h2: "المعلومات الحساسة والطبية",
            body: [
              "يُرجى عدم إرسال السجلات الطبية أو التاريخ السريري أو أي معلومات شخصية حساسة للغاية عبر الموقع. تقدم Home Care - Abu Dhabi دعمًا غير طبي فقط؛ وإذا كان هناك أمر صحي أو سريري يجب مناقشته، يُرجى التواصل معنا مباشرة عبر الهاتف حتى لا يتم تسجيله كتابيًا على الموقع.",
            ],
          },
          {
            h2: "حقوقكم",
            body: [
              "وفقًا للقانون الإماراتي المعمول به، يمكنكم طلب الوصول إلى المعلومات الشخصية التي نحتفظ بها عنكم أو تصحيحها أو حذفها، أو الاعتراض على معالجة معينة أو تقييدها. لممارسة هذه الحقوق، تواصلوا معنا عبر البيانات أدناه.",
            ],
          },
          {
            h2: "خصوصية الأطفال",
            body: [
              "هذا الموقع مخصص للاستخدام من قبل البالغين الذين يرتبون الدعم لأنفسهم أو لأحد أفراد أسرتهم. نحن لا نجمع عن قصد معلومات شخصية مباشرة من الأطفال.",
            ],
          },
          {
            h2: "التغييرات على هذه السياسة",
            body: [
              "قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر لتعكس التغييرات في ممارساتنا أو المتطلبات القانونية. سيتم نشر النسخة المحدثة على هذه الصفحة مع تاريخ سريان منقح.",
            ],
          },
          {
            h2: "تواصلوا معنا",
            body: [
              "إذا كانت لديكم أسئلة حول سياسة الخصوصية هذه أو كيفية التعامل مع معلوماتكم، تواصلوا معنا عبر contact@homecareabudhabi.com أو 3787 352 54 971+.",
            ],
          },
        ],
      },
      terms: {
        intro: "من خلال الوصول إلى موقع homecareabudhabi.com (“الموقع”) أو استخدامه أو إرسال استفسار عبره، فإنكم توافقون على الالتزام بهذه الشروط والأحكام. إذا كنتم لا توافقون، يُرجى عدم استخدام الموقع.",
        sections: [
          {
            h2: "عن خدمتنا",
            body: [
              "تقدم Home Care - Abu Dhabi رعاية منزلية ومرافقة ودعمًا عمليًا غير طبي للأفراد والعائلات في أبوظبي، بما يشمل خدمات مثل رفقة كبار السن والمساعدة المنزلية ودعم ذوي الإعاقة والمساعدة في الحياة اليومية ودعم الراحة للعائلة.",
              "تنطبق هذه الشروط على استخدامكم للموقع؛ أما الترتيبات المحددة للدعم فيتم الاتفاق عليها بشكل منفصل ومباشر مع فريقنا.",
            ],
          },
          {
            h2: "النطاق غير الطبي",
            body: [
              "خدمتنا غير طبية بشكل صارم. نحن لا نقدم التمريض أو التقييم السريري أو التشخيص أو العلاج أو إعطاء الأدوية أو الحقن أو العناية بالجروح أو أي إجراء طبي أو سريري آخر.",
              "إذا كنتم أو الشخص الذي تستفسرون بشأنه بحاجة إلى رعاية سريرية أو طبية، يُرجى التواصل مع مقدم رعاية صحية مرخص، أو في حالات الطوارئ، الاتصال بالرقم 998 (الإسعاف) أو 999 (الشرطة) في دولة الإمارات.",
            ],
          },
          {
            h2: "الاستفسارات وترتيب الدعم",
            body: [
              "يُعد إرسال نموذج الاستفسار طلبًا للحصول على معلومات ولا ينشئ حجزًا أو عقدًا ملزمًا. يتم تأكيد التوافر ونطاق الخدمة والجدول والرسوم بشكل منفصل ومباشر بينكم وبين Home Care - Abu Dhabi قبل بدء أي دعم.",
            ],
          },
          {
            h2: "دقة المعلومات",
            body: [
              "توافقون على تقديم معلومات دقيقة وحديثة وكاملة عند إرسال الاستفسار، بما يشمل احتياجات الشخص الذي يحتاج إلى الدعم والمنطقة في أبوظبي وأي معلومات عن المنزل ذات صلة بترتيب المساعدة بأمان.",
            ],
          },
          {
            h2: "مسؤوليات العميل",
            body: [
              "عند ترتيب الدعم، توافقون على توفير بيئة آمنة لفريقنا، والإفصاح عن أي مخاطر أو قواعد منزلية ذات صلة مسبقًا، ومعاملة مقدمي الرعاية بلباقة واحترام.",
            ],
          },
          {
            h2: "الرسوم والدفع",
            body: [
              "يتم إبلاغكم برسوم أي دعم متفق عليه والاتفاق عليها معكم مباشرة قبل بدء الدعم، ولا يتم نشرها على هذا الموقع. سيتم تحديد شروط الدفع بشكل منفصل.",
            ],
          },
          {
            h2: "الإلغاء",
            body: [
              "يجب ترتيب إلغاء أو إعادة جدولة الدعم المتفق عليه مباشرة مع فريقنا وبأكبر قدر ممكن من الإشعار المسبق. سيتم تأكيد شروط الإلغاء المحددة كجزء من اتفاقية الخدمة الخاصة بكم.",
            ],
          },
          {
            h2: "استخدام الموقع",
            body: [
              "توافقون على عدم إساءة استخدام الموقع، بما في ذلك عن طريق إرسال معلومات كاذبة أو احتيالية أو ضارة، أو محاولة التدخل في تشغيله أو أمنه، أو استخدام أدوات آلية للوصول إلى الموقع أو استخراج بياناته دون إذننا.",
            ],
          },
          {
            h2: "الملكية الفكرية",
            body: [
              "جميع المحتويات الموجودة على هذا الموقع، بما في ذلك النصوص والصور والتصميم، مملوكة لـ Home Care - Abu Dhabi أو مرخصة لها، ولا يجوز نسخها أو إعادة إنتاجها أو استخدامها دون موافقتنا الكتابية المسبقة، باستثناء ما يلزم لعرض الموقع بمتصفح ويب عادي.",
            ],
          },
          {
            h2: "تحديد المسؤولية",
            body: [
              "إلى الحد الذي يسمح به القانون الإماراتي، لا تتحمل Home Care - Abu Dhabi المسؤولية عن أي خسارة غير مباشرة أو عرضية أو تبعية ناتجة عن استخدامكم للموقع. لا يحد أي بند في هذه الشروط من المسؤولية التي لا يمكن استبعادها بموجب القانون الإماراتي.",
            ],
          },
          {
            h2: "القانون الحاكم",
            body: [
              "تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة والقوانين المعمول بها في إمارة أبوظبي. تخضع أي نزاعات للاختصاص القضائي الحصري للمحاكم المختصة في أبوظبي.",
            ],
          },
          {
            h2: "التغييرات على هذه الشروط",
            body: [
              "قد نقوم بتحديث هذه الشروط من وقت لآخر. يشكل استمرار استخدام الموقع بعد نشر التغييرات قبولًا للشروط المعدلة.",
            ],
          },
          {
            h2: "تواصلوا معنا",
            body: [
              "يمكن إرسال الأسئلة حول هذه الشروط إلى contact@homecareabudhabi.com أو 3787 352 54 971+.",
            ],
          },
        ],
      },
    },
    services: {
      h1: "خدمات الرعاية المنزلية غير الطبية",
      intro: "دعم مرن للأفراد والعائلات في جميع أنحاء أبوظبي، يُقدَّم بكرامة وصبر واحترام.",
      categories: [
        ["رفقة كبار السن", ["المحادثة والزيارات الاجتماعية", "المرافقة في المشي والنزهات", "الهوايات والقراءة والألعاب", "مرافقة المواعيد"]],
        ["المساعدة المنزلية", ["أعمال منزلية خفيفة", "الغسيل وتنظيم المنزل", "التسوق والمهام الخارجية", "دعم منزلي عام"]],
        ["دعم ذوي الإعاقة", ["دعم الروتين والاستقلالية", "المشاركة المجتمعية", "المساعدة على الحركة", "المرافقة والراحة"]],
        ["الدعم المنزلي", ["الإشراف داخل المنزل", "اللعب والأنشطة", "روتين الوجبات والنوم", "دعم أسري مرن"]],
        ["المساعدة في الحياة اليومية", ["تذكيرات الروتين", "المساعدة في اللبس والعناية الشخصية", "إعداد الوجبات", "الدعم داخل المنزل"]],
        ["الطعام والمهام الخارجية", ["إعداد وجبات بسيطة", "التسوق لشراء البقالة", "جلب الاحتياجات الأساسية", "ترتيب المطبخ"]],
      ] as [string, string[]][],
      excludedTitle: "خدمات لا نقدمها",
      excludedBody: "التمريض الطبي، والحقن، والعناية بالجروح، والتقييمات السريرية، والعناية بالقسطرة، وإعطاء الأدوية، والعلاج الطبيعي، أو العلاج الطبي الطارئ. على العملاء الذين يحتاجون إلى رعاية سريرية استخدام مقدم رعاية صحية مرخص بشكل مناسب.",
      formEyebrow: "أخبرونا بالدعم الذي تحتاجونه",
      formP: "سنناقش روتين الشخص، والجدول المفضل، والموقع، والمهام العملية التي يحتاج إلى المساعدة فيها.",
    },
  },
} as const;
