import __si from '../styles/si/pages/[konum].module.css'
// ─────────────────────────────────────────────────────────────
// Yerel GEO ve SEO uzmanı sayfaları:
//   /kadikoy-geo-uzmani, /kartal-geo-uzmani ...    (içerik: lib/geo-konum/ilceler-icerik.json)
//   /kadikoy-seo-uzmani, /kartal-seo-uzmani ...    (içerik: lib/seo-konum/ilceler.json)
//
// • Yalnızca lib/geo-konum/ilceler.js'teki 40 konum × 2 adres üretilir (fallback: false);
//   kök dizindeki diğer tüm adresler eskisi gibi 404 döner. Statik sayfalar
//   (ör. /seo-uzmani) her zaman bu dinamik rotadan önce eşleşir.
// • Bilinçli olarak hiçbir menüye, footer'a veya site içi aramaya bağlı değil.
//   Keşif yalnızca TR sitemap üzerinden.
// • İçerik build sırasında getStaticProps'ta üretilir; varyant metinleri
//   istemci paketine girmez.
// ─────────────────────────────────────────────────────────────
import Link from 'next/link'
import Head from 'next/head'
import { KONUM_SAYFA_SLUGLARI, konumBul } from '../lib/geo-konum/ilceler'
import GEO_ILCELER from '../lib/geo-konum/ilceler-icerik.json'
import { ilceSayfasi } from '../lib/ilce-sayfa'
import { SEO_KONUM_SLUGLARI, seoKonumBul, seoKonumSayfasi } from '../lib/seo-konum'
import SEO_ILCELER from '../lib/seo-konum/ilceler.json'
import AiOzetle from '../components/AiOzetle'
import YaziKartlari from '../components/YaziKartlari'
import { yaziKartlari, ilceYazilari } from '../lib/yazi-kart'

// Sayfa tipine göre değişen metinler
const TIP = {
  geo: {
    rozet: 'GEO UZMANI', serviceType: 'Generative Engine Optimization (GEO) danışmanlığı',
    katalog: ['Yapay zekâ görünürlük analizi', 'Varlık (entity) ve şema optimizasyonu', 'Alıntılanabilir içerik yapısı', 'Marka bahsi ve dijital PR', 'ChatGPT, Gemini ve Perplexity görünürlük takibi'],
    heroCta: 'Ücretsiz GEO Analizi Al →', ctaRozet: 'ÜCRETSİZ GEO ANALİZİ',
    ctaBaslik: 'Markanız yapay zekâ cevaplarında nasıl görünüyor?',
    ctaMetin: "ChatGPT, Gemini ve Perplexity'de markanızın bugünkü görünürlüğünü birlikte inceleyelim.",
  },
  seo: {
    rozet: 'SEO UZMANI', serviceType: 'SEO danışmanlığı',
    katalog: ['Teknik SEO denetimi', 'Yerel SEO ve Google Business Profile', 'Anahtar kelime ve içerik stratejisi', 'Hizmet bölgesi ve şube sayfaları', 'Site içi bağlantı ve şema işaretlemesi', 'Search Console ve GA4 ile ölçümleme'],
    heroCta: 'Ücretsiz SEO Analizi Al →', ctaRozet: 'ÜCRETSİZ SEO ANALİZİ',
    ctaBaslik: 'Siteniz Google aramalarında neden geride kalıyor?',
    ctaMetin: 'Teknik altyapınızı, içerik fırsatlarınızı ve yerel görünürlüğünüzü birlikte inceleyip ilk 90 günün önceliklerini çıkaralım.',
  },
}
const tdStil = { padding: '10px 14px', borderBottom: '1px solid #eee', fontSize: '14px', textAlign: 'left', verticalAlign: 'top' }

const BASE = 'https://fatihemincakiroglu.com'

// [metin](/url) → link, **metin** → kalın
const INLINE_RE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g
const linkStil = { color: 'var(--orange)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }
function satirIci(text) {
  const parcalar = []
  let son = 0
  let m
  INLINE_RE.lastIndex = 0
  while ((m = INLINE_RE.exec(text)) !== null) {
    if (m.index > son) parcalar.push(text.slice(son, m.index))
    const key = `i${m.index}`
    if (m[1] !== undefined) {
      parcalar.push(m[2].startsWith('/')
        ? <Link key={key} href={m[2]} style={linkStil}>{m[1]}</Link>
        : <a key={key} href={m[2]} target="_blank" rel="noopener noreferrer" style={linkStil}>{m[1]}</a>)
    } else {
      parcalar.push(<strong className={__si.seJaR2l} key={key}>{m[3]}</strong>)
    }
    son = INLINE_RE.lastIndex
  }
  if (son < text.length) parcalar.push(text.slice(son))
  return parcalar
}
const duzMetin = (t) => t.replace(INLINE_RE, (_, a, __, b) => a ?? b)

function Blok({ b }) {
  switch (b.t) {
    case 'h2':
      return (
        <h2 className={__si.sBLtpFg}>
          <span className={__si.sWeTl9S}></span>{b.x}
        </h2>
      )
    case 'h3':
      return <h3 className={__si.snvhGUz}>{b.x}</h3>
    case 'q':
      return (
        <blockquote className={__si.sdomW39}>
          {b.x}
        </blockquote>
      )
    case 'ol':
      return (
        <ol className={__si.sON65S5}>
          {b.x.map((li, i) => <li className={__si.s57EwaZ} key={i}>{satirIci(li)}</li>)}
        </ol>
      )
    case 'table':
      return (
        <div className={__si.shi9lco}>
          <table className={__si.s5OWvRU}>
            <thead>
              <tr className={__si.syWYwmZ}>{b.x.basliklar.map((h, i) => <th key={i} style={{ ...tdStil, color: '#111', fontWeight: 700 }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.x.satirlar.map((r, ri) => <tr key={ri}>{r.map((c, i) => <td key={i} style={{ ...tdStil, color: '#555', fontWeight: i === 0 ? 600 : 400 }}>{satirIci(c)}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      )
    case 'ul':
      return (
        <ul className={__si.sON65S5}>
          {b.x.map((li, i) => <li className={__si.sc4PxVs} key={i}>{satirIci(li)}</li>)}
        </ul>
      )
    default:
      return <p className={__si.sg9mIrx}>{satirIci(b.x)}</p>
  }
}

export default function KonumUzmani({ tip = 'geo', slug, meta, alt = null, bloklar, sss, sssNot = null, konumAdi, yazilar = [] }) {
  const canonical = `${BASE}/${slug}`
  const T = TIP[tip]

  // Tek @graph: WebPage + BreadcrumbList + Service + FAQPage birbirine @id ile bağlı.
  // Person / WebSite düğümleri _document.js'te tanımlı (#person, #website).
  const alan = { '@type': 'AdministrativeArea', name: `${konumAdi}, İstanbul`, containedInPlace: { '@type': 'City', name: 'İstanbul', addressCountry: 'TR' } }
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: meta.title,
        description: meta.desc, inLanguage: 'tr-TR',
        isPartOf: { '@id': `${BASE}/#website` },
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        about: { '@id': `${canonical}#service` },
        author: { '@id': `${BASE}/#person` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: BASE },
          { '@type': 'ListItem', position: 2, name: tip === 'seo' ? 'SEO Uzmanı' : 'GEO Uzmanı', item: `${BASE}/${tip === 'seo' ? 'seo-uzmani' : 'geo-uzmani'}` },
          { '@type': 'ListItem', position: 3, name: meta.h1, item: canonical },
        ],
      },
      {
        '@type': 'Service', '@id': `${canonical}#service`,
        name: meta.h1, serviceType: T.serviceType, description: meta.desc, url: canonical,
        provider: { '@id': `${BASE}/#person` },
        areaServed: alan,
        audience: { '@type': 'BusinessAudience', name: `${konumAdi} bölgesindeki işletmeler` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: `${meta.h1} hizmetleri`,
          itemListElement: T.katalog.map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, areaServed: alan } })),
        },
      },
      {
        '@type': 'FAQPage', '@id': `${canonical}#faq`,
        mainEntity: sss.map(f => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: duzMetin(f.c) } })),
      },
    ],
  }

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.desc} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={meta.title} key="og-title" />
        <meta property="og:description" content={meta.desc} key="og-description" />
        <meta property="og:url" content={canonical} key="og-url" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      <div className={__si.s6XCpt9}>
        {/* Breadcrumb: Ana Sayfa › {İlçe} GEO/SEO Uzmanı */}
        <nav className={__si.s41ibU1} aria-label="breadcrumb">
          <div className={__si.s65RIwg}>
            <Link className={__si.srq4xF1} href="/">Ana Sayfa</Link>
            <span className={__si.swK1RP6}>›</span>
            <Link className={__si.srq4xF1} href={tip === 'seo' ? '/seo-uzmani' : '/geo-uzmani'}>{tip === 'seo' ? 'SEO Uzmanı' : 'GEO Uzmanı'}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T} aria-current="page">{meta.h1}</span>
          </div>
        </nav>

        {/* Hero */}
        <header className={__si.sdnOtvz}>
          <div className={__si.slLBRgi}>
            <div className={__si.sfPQh7P}>
              {T.rozet} · {konumAdi.toLocaleUpperCase('tr')}
            </div>
            <h1 className={__si.sZ5M81J}>{meta.h1}</h1>
            {alt && <p className={__si.sGlYSJr}>{alt}</p>}
            <div className={__si.s9JdZlH}>
              <Link className={__si.sGY17Ax} href="/randevu">{T.heroCta}</Link>
              <Link className={__si.sQeQAlN} href="/iletisim">İletişime Geç</Link>
            </div>
          </div>
        </header>

        {/* İçerik */}
        <main className={__si.sHdZjx4}>
          <article className={__si.sCSqhYc}>
            <AiOzetle url={canonical} baslik={meta.h1} tur="sayfa" />
            {bloklar.map((b, i) => <Blok key={i} b={b} />)}

            <h2 className={__si.sBLtpFg}>
              <span className={__si.sWeTl9S}></span>Sıkça Sorulan Sorular
            </h2>
            {sss.map((f, i) => (
              <div className={__si.s7fFxl0} key={i}>
                <h3 className={__si.sJzMV1G}>{f.s}</h3>
                <p className={__si.sd7ZTSZ}>{satirIci(f.c)}</p>
              </div>
            ))}
            {sssNot && <p className={__si.s22dxJz}>{satirIci(sssNot)}</p>}
          </article>
        </main>

        <YaziKartlari kartlar={yazilar} stil={{ maxWidth: '900px', padding: '0 16px 32px' }}
          baslik={`${konumAdi} işletmeleri için faydalı yazılar`}
          aciklama={tip === 'seo'
            ? `${konumAdi} bölgesinde yerel aramalarda öne çıkmak isteyen işletmeler için sektöre göre uygulanabilir SEO taktikleri.`
            : `${konumAdi} bölgesindeki işletmelerin yapay zekâ cevaplarında ve yerel aramalarda görünür olması için okunacak yazılar.`} />

        {/* CTA */}
        <section className={__si.skk8LmY}>
          <div className={__si.sxDWgg4}>
            <div className={__si.s2lkaT6}>{T.ctaRozet}</div>
            <h2 className={__si.sRK4nVB}>{T.ctaBaslik}</h2>
            <p className={__si.s6yZjhd}>{T.ctaMetin}</p>
            <Link className={__si.sFSxxTr} href="/randevu">Ücretsiz görüşme al →</Link>
          </div>
        </section>
      </div>
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: [...KONUM_SAYFA_SLUGLARI, ...SEO_KONUM_SLUGLARI].map(konum => ({ params: { konum } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const s = seoKonumBul(params.konum)
  if (s) {
    const v = SEO_ILCELER[s.slug]
    if (!v) return { notFound: true }
    const sayfa = seoKonumSayfasi(s, v)
    return {
      props: {
        tip: 'seo',
        slug: params.konum,
        konumAdi: s.ad,
        meta: sayfa.meta,
        alt: sayfa.alt,
        bloklar: sayfa.bloklar,
        sss: sayfa.sss,
        yazilar: yaziKartlari(ilceYazilari(s.slug, 'seo'), 'tr'),
      },
    }
  }
  const d = konumBul(params.konum)
  if (!d) return { notFound: true }
  const v = GEO_ILCELER[d.slug]
  if (!v) return { notFound: true }
  const sayfa = ilceSayfasi(d, v, 'geo', KONUM_SAYFA_SLUGLARI)
  return {
    props: {
      tip: 'geo',
      slug: params.konum,
      konumAdi: d.ad,
      meta: sayfa.meta,
      alt: sayfa.alt,
      bloklar: sayfa.bloklar,
      sss: sayfa.sss,
      yazilar: yaziKartlari(ilceYazilari(d.slug, 'geo'), 'tr'),
    },
  }
}
