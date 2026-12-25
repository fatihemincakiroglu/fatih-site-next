import __si from '../../styles/si/pages/sektorler/index.module.css'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { SEKTOR_LISTE } from '../../lib/sektor-liste'
import YaziKartlari from '../../components/YaziKartlari'
import { yaziKartlari, SEKTOREL_YAZILAR } from '../../lib/yazi-kart'

const BASE = 'https://fatihemincakiroglu.com'

// Sektör hizmetleri merkez sayfası - TR: /sektorler, EN: /en/industries
export default function Sektorler(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const canonical = `${BASE}${isEn ? '/en/industries' : '/sektorler'}`
  const t = isEn ? {
    title: 'Industry SEO Services | Fatih Emin Çakıroğlu',
    desc: 'SEO and GEO consulting tailored to clinics, law firms, e-commerce, hotels and tourism, and B2B manufacturers, each with its own search behaviour.',
    h1: 'SEO by Industry',
    giris: 'Every industry searches differently. A clinic deals with health advertising rules and patient trust; a manufacturer with long buying cycles and export markets. These pages explain how I approach SEO and GEO in each one.',
    kart: 'View service →',
  } : {
    title: 'Sektörel SEO Hizmetleri | Fatih Emin Çakıroğlu',
    desc: 'Klinik, hukuk bürosu, e-ticaret, otel ve turizm ile B2B üreticiler için sektöre özel SEO ve GEO danışmanlığı. Her sektörün arama davranışı farklı.',
    h1: 'Sektörlere Göre SEO',
    giris: 'Her sektör farklı arar. Bir klinik sağlık tanıtım kuralları ve hasta güveniyle, bir üretici uzun satın alma süreçleri ve ihracat pazarlarıyla uğraşır. Bu sayfalarda her sektörde SEO ve GEO çalışmasına nasıl yaklaştığımı anlatıyorum.',
    kart: 'Hizmeti incele →',
  }
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage', '@id': `${canonical}#sayfa`, url: canonical, name: t.title, description: t.desc,
    inLanguage: isEn ? 'en' : 'tr-TR', isPartOf: { '@id': `${BASE}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: SEKTOR_LISTE.map((s, i) => ({
        '@type': 'ListItem', position: i + 1, name: isEn ? s.en.ad : s.tr.ad,
        url: `${BASE}${isEn ? `/en/${s.slug_en}` : `/${s.slug}`}`,
      })),
    },
  }
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={t.desc} />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <div className={__si.s6XCpt9}>
        <header className={__si.sWYZx9x}>
          <div className={__si.swj1Pn6}>
            <span className={__si.sZqNsvF}>
              {isEn ? 'INDUSTRIES' : 'SEKTÖRLER'}
            </span>
            <h1 className={__si.sMGc92t}>{t.h1}</h1>
            <p className={__si.s4A1XUG}>{t.giris}</p>
          </div>
        </header>
        <main className={__si.se5Ap9O}>
          <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {SEKTOR_LISTE.map(s => {
              const l = isEn ? s.en : s.tr
              return (
                <Link className={__si.sOmWHxp} key={s.slug} href={isEn ? `/en/${s.slug_en}` : `/${s.slug}`}>
                  <div className={__si.sxSmMh0} aria-hidden="true">{s.ikon}</div>
                  <h2 className={__si.s4gR9wV}>{l.ad}</h2>
                  <p className={__si.sx7j1DF}>{l.ozet}</p>
                  <span className={__si.s4CyPFh}>{t.kart}</span>
                </Link>
              )
            })}
          </div>
        </main>
        <YaziKartlari kartlar={isEn ? props.yazilarEn : props.yazilarTr} isEn={isEn}
          stil={{ maxWidth: 'var(--max-w)', padding: '0 16px 96px', marginTop: '-56px' }}
          baslik={isEn ? 'SEO tactics for other industries' : 'Diğer sektörler için SEO taktikleri'}
          aciklama={isEn
            ? 'Practical, numbered SEO guides for industries without a dedicated service page: real estate, restaurants, beauty salons, schools, car dealers, SaaS, accountants and architects.'
            : 'Ayrı hizmet sayfası olmayan sektörler için sayılı, uygulanabilir SEO rehberleri: emlak, restoran ve kafe, güzellik merkezi, eğitim kurumu, oto galeri, SaaS, muhasebe bürosu ve mimarlık ofisi.'} />
      </div>
    </>
  )
}

export async function getStaticProps() {
  return { props: { yazilarTr: yaziKartlari(SEKTOREL_YAZILAR, 'tr'), yazilarEn: yaziKartlari(SEKTOREL_YAZILAR, 'en') } }
}
