import { enYol } from '../lib/en-sluglar'
import { getBlogMeta, getRehberMeta } from '../lib/blog-meta'
import SAYFA_TARIHLERI from '../lib/sayfa-tarihleri.json'
import { YAYINDAKI_BLOG_SLUGS, YAYINDAKI_REHBER_SLUGS } from '../lib/content-index'
import { KONUM_SAYFA_SLUGLARI } from '../lib/geo-konum/ilceler'
import { SEO_KONUM_SLUGLARI } from '../lib/seo-konum'

const BASE = 'https://fatihemincakiroglu.com'
// lastmod: sayfanın gerçek son içerik güncellemesi (her gün "bugün" yazılırsa Google lastmod'u yok sayar).
// Yazı ve rehberler: lib/blog-meta.js (guncelleme). Diğer sayfalar: lib/sayfa-tarihleri.json
// (git geçmişinden, scripts/sayfa-tarihleri.py ile üretilir).
const _blogSet = new Set(YAYINDAKI_BLOG_SLUGS)
const _rehberSet = new Set(YAYINDAKI_REHBER_SLUGS)
const _konumSet = new Set([...KONUM_SAYFA_SLUGLARI, ...SEO_KONUM_SLUGLARI])
const _tumTarihler = []
function sonGuncelleme(trUrl) {
  const s = trUrl.replace(/^\//, '')
  let d = SAYFA_TARIHLERI[trUrl]
  if (!d && _blogSet.has(s)) { const m = getBlogMeta(s); d = m?.guncelleme || m?.yayin }
  if (!d && _rehberSet.has(s)) { const m = getRehberMeta(s); d = m?.guncelleme || m?.yayin }
  if (!d && _konumSet.has(s)) d = SAYFA_TARIHLERI.__konum__
  if (!d) d = '2026-12-01'
  return `${d}T09:00:00+03:00`
}

// ── TR PAGES ──────────────────────────────────────────────
const TR_PAGES = [
  { url: '/',               priority: '1.0', changefreq: 'weekly' },
  { url: '/seo-uzmani', priority: '0.9', changefreq: 'monthly' },
  { url: '/geo-uzmani', priority: '0.9', changefreq: 'monthly' },
  { url: '/icerik',         priority: '0.8', changefreq: 'monthly' },
  { url: '/backlink',       priority: '0.8', changefreq: 'monthly' },
  { url: '/performans',     priority: '0.8', changefreq: 'monthly' },
  { url: '/hizmetler',      priority: '0.8', changefreq: 'monthly' },
  { url: '/hakkimda',       priority: '0.7', changefreq: 'monthly' },
  { url: '/referanslar',    priority: '0.7', changefreq: 'monthly' },
  { url: '/vakalar',        priority: '0.7', changefreq: 'monthly' },
  { url: '/blog',           priority: '0.8', changefreq: 'weekly'  },
  { url: '/rehber',         priority: '0.8', changefreq: 'weekly'  },
  { url: '/kaynaklar',      priority: '0.7', changefreq: 'monthly' },
  { url: '/araclar',        priority: '0.7', changefreq: 'monthly' },
  { url: '/sss',            priority: '0.7', changefreq: 'monthly' },
  { url: '/ai-sozluk',      priority: '0.7', changefreq: 'monthly' },
  { url: '/seo-rehberi',    priority: '0.8', changefreq: 'monthly' },
  { url: '/geo-rehberi',    priority: '0.8', changefreq: 'monthly' },
  { url: '/fiyatlandirma',  priority: '0.6', changefreq: 'monthly' },
  { url: '/iletisim',       priority: '0.6', changefreq: 'monthly' },
  { url: '/randevu',        priority: '0.6', changefreq: 'monthly' },
  { url: '/sektorler',      priority: '0.8', changefreq: 'monthly' },
  { url: '/klinik-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/avukat-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/e-ticaret-seo-danismanligi', priority: '0.8', changefreq: 'monthly' },
  { url: '/otel-turizm-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/b2b-uretici-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/schema-olusturucu', priority: '0.7', changefreq: 'monthly' },
  { url: '/yonlendirme-olusturucu', priority: '0.7', changefreq: 'monthly' },
  { url: '/robots-txt-test', priority: '0.7', changefreq: 'monthly' },
  { url: '/hreflang-olusturucu', priority: '0.7', changefreq: 'monthly' },
  { url: '/serp-onizleme', priority: '0.7', changefreq: 'monthly' },
  { url: '/utm-olusturucu', priority: '0.7', changefreq: 'monthly' },
  { url: '/og-onizleme', priority: '0.7', changefreq: 'monthly' },
  { url: '/seo-roi-hesaplayici', priority: '0.7', changefreq: 'monthly' },
  { url: '/yonlendirme-zinciri-kontrol', priority: '0.7', changefreq: 'monthly' },
  { url: '/anahtar-kelime-gruplama', priority: '0.7', changefreq: 'monthly' },
  { url: '/site-haritasi-olusturucu', priority: '0.7', changefreq: 'monthly' },
  { url: '/meta-etiket-olusturucu', priority: '0.7', changefreq: 'monthly' },
  { url: '/indekslenebilirlik-kontrolu', priority: '0.7', changefreq: 'monthly' },
  { url: '/schema-dogrulayici', priority: '0.7', changefreq: 'monthly' },
  { url: '/google-guncellemeleri', priority: '0.7', changefreq: 'weekly' },
]

// NOT: /gizlilik, /kullanim-kosullari, /en/privacy ve /en/terms sayfaları
// noindex olduğu için sitemap'e EKLENMEZ (noindex + sitemap çelişkili sinyaldir).

// ── EN PAGES ──────────────────────────────────────────────
const EN_PAGES = [
  { url: '/en',                      priority: '0.9', changefreq: 'weekly'  },
  { url: '/en/seo-consulting',       priority: '0.9', changefreq: 'monthly' },
  { url: '/en/geo-consulting',       priority: '0.9', changefreq: 'monthly' },
  { url: '/en/content-strategy',     priority: '0.8', changefreq: 'monthly' },
  { url: '/en/backlink-digital-pr',  priority: '0.8', changefreq: 'monthly' },
  { url: '/en/performance-growth',   priority: '0.8', changefreq: 'monthly' },
  { url: '/en/services',             priority: '0.8', changefreq: 'monthly' },
  { url: '/en/about',                priority: '0.7', changefreq: 'monthly' },
  { url: '/en/testimonials',         priority: '0.7', changefreq: 'monthly' },
  { url: '/en/case-studies',         priority: '0.7', changefreq: 'monthly' },
  { url: '/en/blog',                 priority: '0.8', changefreq: 'weekly'  },
  { url: '/en/guides',               priority: '0.8', changefreq: 'weekly'  },
  { url: '/en/resources',            priority: '0.7', changefreq: 'monthly' },
  { url: '/en/tools',                priority: '0.7', changefreq: 'monthly' },
  { url: '/en/faq',                  priority: '0.7', changefreq: 'monthly' },
  { url: '/en/ai-glossary',          priority: '0.7', changefreq: 'monthly' },
  { url: '/en/seo-guide',            priority: '0.8', changefreq: 'monthly' },
  { url: '/en/geo-guide',            priority: '0.8', changefreq: 'monthly' },
  { url: '/en/pricing',              priority: '0.6', changefreq: 'monthly' },
  { url: '/en/contact',              priority: '0.6', changefreq: 'monthly' },
  { url: '/en/book-a-call',          priority: '0.6', changefreq: 'monthly' },
  { url: '/en/industries',           priority: '0.8', changefreq: 'monthly' },
  { url: '/en/healthcare-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/en/law-firm-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/en/ecommerce-seo-consulting', priority: '0.8', changefreq: 'monthly' },
  { url: '/en/hotel-tourism-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/en/b2b-manufacturer-seo', priority: '0.8', changefreq: 'monthly' },
  { url: '/en/schema-generator', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/redirect-generator', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/robots-txt-tester', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/hreflang-generator', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/serp-preview', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/utm-builder', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/og-preview', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/seo-roi-calculator', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/redirect-checker', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/keyword-clustering', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/sitemap-generator', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/meta-tag-generator', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/indexability-checker', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/schema-validator', priority: '0.7', changefreq: 'monthly' },
  { url: '/en/google-updates', priority: '0.7', changefreq: 'weekly' },
]

// ── BLOG & REHBER SLUGS ───────────────────────────────────
// Tek kaynak: lib/content-index.js
// Sitemap'e yalnızca gerçek içeriği yazılmış sayfalar girer. Dolgu/şablon
// içerikli URL'lerin sitemap'te olması thin-content sinyali yaratır.
const BLOG_SLUGS = YAYINDAKI_BLOG_SLUGS
const REHBER_SLUGS = YAYINDAKI_REHBER_SLUGS

// ── XML BUILDERS ─────────────────────────────────────────
function buildUrlEntry(url, priority, changefreq, trUrl, enUrl) {
  return `
  <url>
    <loc>${BASE}${url}</loc>
    <lastmod>${sonGuncelleme(trUrl)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="tr" href="${BASE}${trUrl}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${BASE}${enUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE}${trUrl}"/>
  </url>`
}

// Tek dilli (yalnızca TR) sayfalar: hreflang alternatifi basılmaz.
function buildUrlEntryTR(url, priority, changefreq) {
  return `
  <url>
    <loc>${BASE}${url}</loc>
    <lastmod>${sonGuncelleme(url)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
}

// TR↔EN URL mapping
const TR_EN_MAP = {
  '/': '/en',
  '/seo-uzmani': '/en/seo-consulting',
  '/geo-uzmani': '/en/geo-consulting',
  '/icerik': '/en/content-strategy',
  '/backlink': '/en/backlink-digital-pr',
  '/performans': '/en/performance-growth',
  '/hizmetler': '/en/services',
  '/hakkimda': '/en/about',
  '/referanslar': '/en/testimonials',
  '/vakalar': '/en/case-studies',
  '/blog': '/en/blog',
  '/rehber': '/en/guides',
  '/kaynaklar': '/en/resources',
  '/araclar': '/en/tools',
  '/sss': '/en/faq',
  '/ai-sozluk': '/en/ai-glossary',
  '/seo-rehberi': '/en/seo-guide',
  '/geo-rehberi': '/en/geo-guide',
  '/fiyatlandirma': '/en/pricing',
  '/iletisim': '/en/contact',
  '/randevu': '/en/book-a-call',
  '/gizlilik': '/en/privacy',
  '/kullanim-kosullari': '/en/terms',
  '/sektorler': '/en/industries',
  '/schema-olusturucu': '/en/schema-generator',
  '/yonlendirme-olusturucu': '/en/redirect-generator',
  '/robots-txt-test': '/en/robots-txt-tester',
  '/hreflang-olusturucu': '/en/hreflang-generator',
  '/serp-onizleme': '/en/serp-preview',
  '/utm-olusturucu': '/en/utm-builder',
  '/og-onizleme': '/en/og-preview',
  '/seo-roi-hesaplayici': '/en/seo-roi-calculator',
  '/yonlendirme-zinciri-kontrol': '/en/redirect-checker',
  '/anahtar-kelime-gruplama': '/en/keyword-clustering',
  '/site-haritasi-olusturucu': '/en/sitemap-generator',
  '/meta-etiket-olusturucu': '/en/meta-tag-generator',
  '/indekslenebilirlik-kontrolu': '/en/indexability-checker',
  '/schema-dogrulayici': '/en/schema-validator',
  '/google-guncellemeleri': '/en/google-updates',
  '/klinik-seo': '/en/healthcare-seo',
  '/avukat-seo': '/en/law-firm-seo',
  '/e-ticaret-seo-danismanligi': '/en/ecommerce-seo-consulting',
  '/otel-turizm-seo': '/en/hotel-tourism-seo',
  '/b2b-uretici-seo': '/en/b2b-manufacturer-seo',
}

function buildSitemapTR() {
  const urls = TR_PAGES.map(p => {
    const enUrl = TR_EN_MAP[p.url] || p.url
    return buildUrlEntry(p.url, p.priority, p.changefreq, p.url, enUrl)
  }).join('')

  const blogUrls = BLOG_SLUGS.map(slug =>
    buildUrlEntry(`/${slug}`, '0.6', 'monthly', `/${slug}`, enYol(slug))
  ).join('')

  const rehberUrls = REHBER_SLUGS.map(slug =>
    buildUrlEntry(`/${slug}`, '0.6', 'monthly', `/${slug}`, enYol(slug))
  ).join('')

  // Yerel GEO ve SEO uzmanı sayfaları (menüye bağlı değil; keşif sitemap üzerinden)
  const konumUrls = [...KONUM_SAYFA_SLUGLARI, ...SEO_KONUM_SLUGLARI].map(slug =>
    buildUrlEntryTR(`/${slug}`, '0.6', 'monthly')
  ).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <script xmlns="http://www.w3.org/1999/xhtml" src="/sitemap.js"></script>
${urls}
${blogUrls}
${rehberUrls}
${konumUrls}
</urlset>`
}

function buildSitemapEN() {
  const EN_TR_MAP = Object.fromEntries(Object.entries(TR_EN_MAP).map(([k,v]) => [v, k]))

  const urls = EN_PAGES.map(p => {
    const trUrl = EN_TR_MAP[p.url] || p.url
    return buildUrlEntry(p.url, p.priority, p.changefreq, trUrl, p.url)
  }).join('')

  const blogUrls = BLOG_SLUGS.map(slug =>
    buildUrlEntry(enYol(slug), '0.6', 'monthly', `/${slug}`, enYol(slug))
  ).join('')

  const rehberUrls = REHBER_SLUGS.map(slug =>
    buildUrlEntry(enYol(slug), '0.6', 'monthly', `/${slug}`, enYol(slug))
  ).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <script xmlns="http://www.w3.org/1999/xhtml" src="/sitemap.js"></script>
${urls}
${blogUrls}
${rehberUrls}
</urlset>`
}

function enYeniTarih() {
  const hepsi = [...Object.values(SAYFA_TARIHLERI), ...YAYINDAKI_BLOG_SLUGS.map(s => getBlogMeta(s)?.guncelleme || ''), ...YAYINDAKI_REHBER_SLUGS.map(s => getRehberMeta(s)?.guncelleme || '')]
  return `${hepsi.filter(Boolean).sort().pop()}T09:00:00+03:00`
}

function buildSitemapIndex() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <script xmlns="http://www.w3.org/1999/xhtml" src="/sitemap.js"></script>
  <sitemap>
    <loc>${BASE}/sitemap-tr.xml</loc>
    <lastmod>${enYeniTarih()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE}/sitemap-en.xml</loc>
    <lastmod>${enYeniTarih()}</lastmod>
  </sitemap>
</sitemapindex>`
}

// ── ROUTE HANDLERS ────────────────────────────────────────
export default function Sitemap() { return null }

export async function getServerSideProps({ req, res }) {
  const path = req.url

  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate')

  if (path === '/sitemap-tr.xml') {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.write(buildSitemapTR())
  } else if (path === '/sitemap-en.xml') {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.write(buildSitemapEN())
  } else {
    // /sitemap.xml - index
    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.write(buildSitemapIndex())
  }

  res.end()
  return { props: {} }
}
