import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { pages } from './data/pages'
import { pagesAr } from './data/pagesAr'

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  )
}

export interface RouteMeta {
  path: string
  title: string
  description: string
  lang: 'en' | 'ar'
}

const SITE = 'Home Care - Abu Dhabi'

interface FixedPage {
  path: string
  titleEn: string
  descEn: string
  titleAr: string
  descAr: string
}

const fixedPages: FixedPage[] = [
  {
    path: '/',
    titleEn: `${SITE} | Non-medical home care`,
    descEn: 'Non-medical home care, companionship, home assistance and disability support in Abu Dhabi.',
    titleAr: `الرعاية المنزلية غير الطبية في أبوظبي | ${SITE}`,
    descAr: 'دعم منزلي غير طبي في أبوظبي يشمل رفقة كبار السن والمساعدة اليومية ودعم أصحاب الهمم داخل المنزل.',
  },
  {
    path: '/services',
    titleEn: `Home care services | ${SITE}`,
    descEn: 'Browse non-medical home care services in Abu Dhabi, including elderly companionship, home assistance, disability support and daily living help.',
    titleAr: `خدمات الرعاية المنزلية | ${SITE}`,
    descAr: 'تصفّحوا خدمات الرعاية المنزلية غير الطبية في أبوظبي، بما في ذلك رفقة كبار السن والمساعدة المنزلية ودعم ذوي الإعاقة والمساعدة في الحياة اليومية.',
  },
  {
    path: '/guides',
    titleEn: `Home care guides | ${SITE}`,
    descEn: 'Practical guides about non-medical home care and companionship in Abu Dhabi for families and carers.',
    titleAr: `أدلة الرعاية المنزلية | ${SITE}`,
    descAr: 'أدلة عملية حول الرعاية المنزلية غير الطبية والمرافقة في أبوظبي للعائلات ومقدمي الرعاية.',
  },
  {
    path: '/locations',
    titleEn: `Areas we cover in Abu Dhabi | ${SITE}`,
    descEn: `${SITE} provides non-medical home support across Al Reem Island, Khalifa City, Al Raha Beach, Saadiyat Island, Yas Island and other Abu Dhabi communities.`,
    titleAr: `المناطق التي نغطيها في أبوظبي | ${SITE}`,
    descAr: `تقدم ${SITE} دعمًا منزليًا غير طبي في جزيرة الريم ومدينة خليفة وشاطئ الراحة وجزيرة السعديات وجزيرة ياس ومجتمعات أخرى في أبوظبي.`,
  },
  {
    path: '/resources',
    titleEn: `Home care resources | ${SITE}`,
    descEn: 'Resources and information for families arranging non-medical home care and companionship in Abu Dhabi.',
    titleAr: `مصادر الرعاية المنزلية | ${SITE}`,
    descAr: 'موارد ومعلومات للعائلات التي تُرتّب الرعاية المنزلية غير الطبية والمرافقة في أبوظبي.',
  },
  {
    path: '/about',
    titleEn: `About us | ${SITE}`,
    descEn: `Learn about ${SITE}, a non-medical companionship and practical home support service for individuals and families.`,
    titleAr: `من نحن | ${SITE}`,
    descAr: `تعرفوا على ${SITE}، خدمة مرافقة ودعم منزلي عملي غير طبي للأفراد والعائلات.`,
  },
  {
    path: '/contact',
    titleEn: `Contact us | ${SITE}`,
    descEn: `Contact ${SITE} by phone, WhatsApp or email to discuss non-medical home support in Abu Dhabi.`,
    titleAr: `تواصل معنا | ${SITE}`,
    descAr: `تواصلوا مع ${SITE} عبر الهاتف أو واتساب أو البريد الإلكتروني لمناقشة الدعم المنزلي غير الطبي في أبوظبي.`,
  },
  {
    path: '/privacy-policy',
    titleEn: `Privacy policy | ${SITE}`,
    descEn: `How ${SITE} collects and uses information submitted through its enquiry forms.`,
    titleAr: `سياسة الخصوصية | ${SITE}`,
    descAr: `كيف تجمع ${SITE} وتستخدم المعلومات المُرسلة عبر نماذج الاستفسار.`,
  },
  {
    path: '/terms',
    titleEn: `Terms and conditions | ${SITE}`,
    descEn: `Terms and conditions for using the ${SITE} website and non-medical home support service.`,
    titleAr: `الشروط والأحكام | ${SITE}`,
    descAr: `الشروط والأحكام الخاصة باستخدام موقع ${SITE} وخدمة الدعم المنزلي غير الطبي.`,
  },
]

const fixedRoutes: RouteMeta[] = fixedPages.flatMap(p => [
  { path: p.path, title: p.titleEn, description: p.descEn, lang: 'en' as const },
  { path: p.path === '/' ? '/ar' : `/ar${p.path}`, title: p.titleAr, description: p.descAr, lang: 'ar' as const },
])

const contentRoutes: RouteMeta[] = pages.map(p => ({
  path: `/${p.slug}`,
  title: `${p.title} | ${SITE}`,
  description: p.metaDescription,
  lang: 'en',
}))

const arabicContentRoutes: RouteMeta[] = pagesAr.map(p => ({
  path: `/ar/${p.slug}`,
  title: `${p.title} | ${SITE}`,
  description: p.metaDescription,
  lang: 'ar',
}))

export const routes: RouteMeta[] = [...fixedRoutes, ...contentRoutes, ...arabicContentRoutes]
