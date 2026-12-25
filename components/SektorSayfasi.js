import __si from '../styles/si/components/SektorSayfasi.module.css'
import Head from 'next/head'
import Link from 'next/link'
import { renderBlok, renderInline } from './IcerikBlok'
import IlgiliRehberler from './IlgiliRehberler'
import YaziKartlari from './YaziKartlari'
import { SektorGscVakalari } from './GscVakalar'
import { sektorProjeleri } from '../lib/gsc-vakalar'
import { SEKTOR_LISTE } from '../lib/sektor-liste'
import { KONUMLAR } from '../lib/geo-konum/ilceler'

const BASE = 'https://fatihemincakiroglu.com'

// Sektör hizmet sayfası (TR: /sektorler/<slug>, EN: /en/industries/<slug_en>)
export default function SektorSayfasi({ veri, isEn, yazilar = [] }) {
  if (!veri) return null
  const L = isEn ? 'en' : 'tr'
  const v = (k) => veri[`${k}_${L}`]
  const yol = isEn ? `/en/${veri.slug_en}` : `/${veri.slug}`
  const canonical = `${BASE}${yol}`
  const hubYol = isEn ? '/en/industries' : '/sektorler'
  const bolumler = v('bolumler') || []
  const sss = v('sss') || []
  // Meta başlık biçimi: "Konu | Sektörel SEO" (en fazla 54 karakter, iki nokta yok)
  const meta = v('meta_baslik')
  const title = `${meta} | ${isEn ? 'Industry SEO' : 'Sektörel SEO'}`
  const duz = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')
  const ilceler = (veri.ilceler || []).map(s => KONUMLAR.find(k => k.slug === s)).filter(Boolean)
  const digerSektorler = SEKTOR_LISTE.filter(s => s.slug !== veri.slug)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: title, description: v('meta_desc'),
        inLanguage: isEn ? 'en' : 'tr-TR', isPartOf: { '@id': `${BASE}/#website` },
        breadcrumb: { '@id': `${canonical}#breadcrumb` }, about: { '@id': `${canonical}#service` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Ana Sayfa', item: isEn ? `${BASE}/en` : BASE },
          { '@type': 'ListItem', position: 2, name: isEn ? 'Industries' : 'Sektörler', item: `${BASE}${hubYol}` },
          { '@type': 'ListItem', position: 3, name: v('ad'), item: canonical },
        ],
      },
      {
        '@type': 'Service', '@id': `${canonical}#service`, name: v('h1'), serviceType: v('ad'), description: v('meta_desc'), url: canonical,
        provider: { '@id': `${BASE}/#person` },
        areaServed: [{ '@type': 'Country', name: isEn ? 'Turkey' : 'Türkiye' }, { '@type': 'City', name: 'İstanbul' }],
        audience: { '@type': 'BusinessAudience', name: v('ad') },
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: v('h1'),
          itemListElement: (v('hizmetler') || []).map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
        },
      },
      ...(sss.length ? [{
        '@type': 'FAQPage', '@id': `${canonical}#faq`,
        mainEntity: sss.map(f => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: duz(f.c) } })),
      }] : []),
    ],
  }

  const h2Stil = { fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 800, color: '#111', lineHeight: 1.3, margin: '40px 0 14px', display: 'flex', alignItems: 'flex-start', gap: '10px' }
  const cizgi = <span className={__si.sJbAeux}></span>

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={v('meta_desc')} />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <div className={__si.s6XCpt9}>
        <nav className={__si.s41ibU1} aria-label="breadcrumb">
          <div className={__si.sUJwjZE}>
            <Link className={__si.sFWNWj3} href={isEn ? '/en' : '/'}>{isEn ? 'Home' : 'Ana Sayfa'}</Link>
            <span className={__si.swK1RP6}>›</span>
            <Link className={__si.sFWNWj3} href={hubYol}>{isEn ? 'Industries' : 'Sektörler'}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sVra9rT} aria-current="page">{v('ad')}</span>
          </div>
        </nav>

        <header className={__si.sHOKIiL}>
          <div className={__si.s9xUDo3}>
            <span className={__si.sfPQh7P}>
              {isEn ? 'INDUSTRY SEO' : 'SEKTÖREL SEO'}
            </span>
            <h1 className={__si.s0tSCOn}>{v('h1')}</h1>
            <p className={__si.sP5q4id}>{v('alt')}</p>
            <div className={__si.s9JdZlH}>
              <Link className={__si.sGY17Ax} href={isEn ? '/en/book-a-call' : '/randevu'}>{isEn ? 'Book a free call →' : 'Ücretsiz görüşme al →'}</Link>
              <Link className={__si.sQeQAlN} href={isEn ? '/en/contact' : '/iletisim'}>{isEn ? 'Get in touch' : 'İletişime geç'}</Link>
            </div>
          </div>
        </header>

        <main className={__si.sDrXocQ}>
          <article className={__si.sCSqhYc}>
            {bolumler.map((b, bi) => (
              <section key={bi}>
                {b.baslik && <h2 style={{ ...h2Stil, marginTop: bi === 0 ? 0 : '40px' }}>{cizgi}{b.baslik}</h2>}
                {b.paragraflar.map((p, pi) => renderBlok(p, pi, false, '14px'))}
              </section>
            ))}

            {!isEn && ilceler.length > 0 && (
              <section>
                <h2 style={h2Stil}>{cizgi}{`${v('ad')}: İstanbul'da yoğun çalıştığım ilçeler`}</h2>
                <div className={__si.sGSkCxa}>
                  {ilceler.map(k => (
                    <Link className={__si.sNzwkgi} key={k.slug} href={`/${k.slug}-seo-uzmani`}>
                      {k.ad} SEO Uzmanı
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {sss.length > 0 && (
              <section id="sss">
                <h2 style={h2Stil}>{cizgi}{isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}</h2>
                {sss.map((f, i) => (
                  <div className={__si.s7fFxl0} key={i}>
                    <h3 className={__si.sJzMV1G}>{f.s}</h3>
                    <p className={__si.sd7ZTSZ}>{renderInline(f.c)}</p>
                  </div>
                ))}
              </section>
            )}
          </article>
        </main>

        <SektorGscVakalari projeler={sektorProjeleri(veri.slug)} isEn={isEn} sektorAd={v('ad')} />

        <IlgiliRehberler sluglar={veri.rehberler || []} isEn={isEn} stil={{ maxWidth: '920px', padding: '16px 16px 8px' }} />

        <YaziKartlari kartlar={yazilar} isEn={isEn}
          baslik={isEn ? 'Related articles' : 'İlgili yazılar'} />

        <section className={__si.sUhhegP}>
          <h2 className={__si.sTB3tbV}>
            {isEn ? 'Other industries' : 'Diğer sektörler'}
          </h2>
          <div className={__si.sGSkCxa}>
            {digerSektorler.map(s => (
              <Link className={__si.swHixSG} key={s.slug} href={isEn ? `/en/${s.slug_en}` : `/${s.slug}`}>
                {isEn ? s.en.ad : s.tr.ad}
              </Link>
            ))}
          </div>
        </section>

        <section className={__si.s85xVUY}>
          <div className={__si.sxDWgg4}>
            <div className={__si.s2lkaT6}>{isEn ? 'FREE DISCOVERY CALL' : 'ÜCRETSİZ KEŞİF GÖRÜŞMESİ'}</div>
            <h2 className={__si.sRK4nVB}>
              {isEn ? `Let's look at your site together` : 'Sitenize birlikte bakalım'}
            </h2>
            <p className={__si.s6yZjhd}>
              {isEn ? 'In a 30-minute call we review your current visibility, your competitors and the first priorities for the next 90 days.' : '30 dakikalık görüşmede mevcut görünürlüğünüzü, rakiplerinizi ve önümüzdeki 90 günün ilk önceliklerini birlikte inceleyelim.'}
            </p>
            <Link className={__si.sFSxxTr} href={isEn ? '/en/book-a-call' : '/randevu'}>{isEn ? 'Book a call →' : 'Randevu al →'}</Link>
          </div>
        </section>
      </div>
    </>
  )
}
