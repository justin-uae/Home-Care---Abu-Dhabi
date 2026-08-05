// Renders every route to a static HTML file under /dist so the site ships as
// real, crawlable pages (good for SEO) while still hydrating into a normal
// React SPA for in-app navigation. Run after the client + SSR builds
// (see the "build" script in package.json).
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url)) + '/..'
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-server')
const SITE_URL = 'https://www.homecareabudhabi.com'

const ssrEntry = path.join(ssrDir, 'entry-server.js')
if (!existsSync(ssrEntry)) {
  console.error(`SSR bundle not found at ${ssrEntry}. Run the ssr build first.`)
  process.exit(1)
}

const { render, routes } = await import(pathToFileUrl(ssrEntry))

const template = await readFile(path.join(distDir, 'index.html'), 'utf-8')

for (const route of routes) {
  const appHtml = render(route.path)
  const canonical = `${SITE_URL}${route.path === '/' ? '' : route.path}`

  let page = template
  page = page.replace(/<html lang="[^"]*"/, `<html lang="${route.lang}" dir="${route.lang === 'ar' ? 'rtl' : 'ltr'}"`)
  page = page.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
  page = page.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
  )

  const isArabic = route.path === '/ar' || route.path.startsWith('/ar/')
  const enPath = isArabic ? (route.path === '/ar' ? '/' : route.path.slice(3)) : route.path
  const arPath = isArabic ? route.path : (route.path === '/' ? '/ar' : `/ar${route.path}`)
  const extraLinks = `<link rel="canonical" href="${canonical}" />`
    + `<link rel="alternate" hreflang="en" href="${SITE_URL}${enPath}" />`
    + `<link rel="alternate" hreflang="ar" href="${SITE_URL}${arPath}" />`
  page = page.replace('</head>', `${extraLinks}</head>`)

  page = page.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

  const outDir = route.path === '/' ? distDir : path.join(distDir, route.path)
  await mkdir(outDir, { recursive: true })
  await writeFile(path.join(outDir, 'index.html'), page, 'utf-8')
}

await writeSitemap(routes)
await rm(ssrDir, { recursive: true, force: true })

console.log(`Prerendered ${routes.length} pages.`)

async function writeSitemap(routes) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes
    .map(r => {
      const loc = `${SITE_URL}${r.path === '/' ? '/' : r.path}`
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`
    })
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  await writeFile(path.join(distDir, 'sitemap.xml'), xml, 'utf-8')
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function pathToFileUrl(p) {
  return 'file:///' + path.resolve(p).replace(/\\/g, '/')
}
