import __si from '../styles/si/components/AracSayfa.module.css'
import Head from 'next/head'
import Link from 'next/link'
import IlgiliRehberler from './IlgiliRehberler'
import { renderInline } from './IcerikBlok'

const BASE = 'https://fatihemincakiroglu.com'

// Bağımsız araç sayfaları (/schema-olusturucu, /yonlendirme-olusturucu
// ve EN karşılıkları) için ortak kabuk: breadcrumb, başlık, araç, "nasıl kullanılır",
// SSS (FAQPage), ilgili rehberler ve WebApplication şeması.
// Araç kutusundaki içerik sütunu taşmasın (uzun satırlı girdiler, tablolar, kod)
const ARAC_KUTU_CSS = '.arac-kutu, .arac-kutu * { min-width: 0; }' +
  ' .arac-kutu [style*="display:grid"]:not([style*="grid-template-columns"]) { grid-template-columns: minmax(0, 1fr); }' +
  ' .arac-kutu pre { max-width: 100%; overflow-x: auto; }' +
  ' .arac-kutu input, .arac-kutu textarea, .arac-kutu select { max-width: 100%; }'

export default function AracSayfa({ isEn, yol, yolEn, baslik, metaBaslik, metaDesc, giris, adimlar = [], sss = [], rehberler = [], children }) {
  const canonical = `${BASE}${isEn ? yolEn : yol}`
  const duz = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication', '@id': `${canonical}#app`, name: baslik, url: canonical, description: metaDesc,
        applicationCategory: 'DeveloperApplication', operatingSystem: 'Web', inLanguage: isEn ? 'en' : 'tr-TR',
        isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: isEn ? 'USD' : 'TRY' },
        author: { '@id': `${BASE}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Ana Sayfa', item: isEn ? `${BASE}/en` : BASE },
          { '@type': 'ListItem', position: 2, name: isEn ? 'Tools' : 'Araçlar', item: `${BASE}${isEn ? '/en/tools' : '/araclar'}` },
          { '@type': 'ListItem', position: 3, name: baslik, item: canonical },
        ],
      },
      ...(sss.length ? [{
        '@type': 'FAQPage', '@id': `${canonical}#faq`,
        mainEntity: sss.map(f => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: duz(f.c) } })),
      }] : []),
    ],
  }
  const kutu = { background: '#fff', borderRadius: '16px', border: '1px solid #eee', padding: 'clamp(20px, 4vw, 32px)' }
  const h2 = { fontFamily: 'var(--font-display)', fontSize: 'clamp(19px, 3vw, 24px)', fontWeight: 800, color: '#111', margin: '0 0 14px' }

  return (
    <>
      <Head>
        <title>{metaBaslik}</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <div className={__si.s6XCpt9}>
        <nav className={__si.s41ibU1} aria-label="breadcrumb">
          <div className={__si.s13NCN3}>
            <Link className={__si.sFWNWj3} href={isEn ? '/en' : '/'}>{isEn ? 'Home' : 'Ana Sayfa'}</Link>
            <span className={__si.swK1RP6}>›</span>
            <Link className={__si.sFWNWj3} href={isEn ? '/en/tools' : '/araclar'}>{isEn ? 'Tools' : 'Araçlar'}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sVra9rT} aria-current="page">{baslik}</span>
          </div>
        </nav>

        <header className={__si.sMuhIOx}>
          <div className={__si.swj1Pn6}>
            <span className={__si.sZqNsvF}>
              {isEn ? 'FREE TOOL' : 'ÜCRETSİZ ARAÇ'}
            </span>
            <h1 className={__si.sgpBGgA}>{baslik}</h1>
            <p className={__si.s4A1XUG}>{renderInline(giris)}</p>
          </div>
        </header>

        <main className={__si.sJsX1KA} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)' }}>
          {/* dangerouslySetInnerHTML: tırnaklar sunucu HTML'inde kaçışlanınca hidrasyon uyuşmazlığı olmasın */}
          <style dangerouslySetInnerHTML={{ __html: ARAC_KUTU_CSS }} />
          <section className="arac-kutu" style={kutu} aria-label={baslik}>{children}</section>

          {adimlar.length > 0 && (
            <section style={kutu}>
              <h2 style={h2}>{isEn ? 'How to use it' : 'Nasıl kullanılır?'}</h2>
              <ol className={__si.s1VwArZ}>
                {adimlar.map((a, i) => <li className={__si.s57EwaZ} key={i}>{renderInline(a)}</li>)}
              </ol>
            </section>
          )}

          {sss.length > 0 && (
            <section style={kutu}>
              <h2 style={h2}>{isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}</h2>
              {sss.map((f, i) => (
                <div className={__si.sEVJjRi} key={i} style={{ borderTop: i ? '1px solid #f0ece6' : 'none' }}>
                  <h3 className={__si.sJzMV1G}>{f.s}</h3>
                  <p className={__si.sd7ZTSZ}>{renderInline(f.c)}</p>
                </div>
              ))}
            </section>
          )}
        </main>
        <IlgiliRehberler sluglar={rehberler} isEn={isEn} stil={{ padding: '8px 16px 72px' }} />
      </div>
    </>
  )
}

// Araç sayfalarında ortak form stilleri
export const formStil = {
  etiket: { display: 'block', fontSize: '13px', fontWeight: 600, color: '#444', marginBottom: '6px' },
  girdi: { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', fontFamily: 'var(--font-body)', background: '#fff', color: '#111', minWidth: 0 },
  buton: { padding: '10px 18px', borderRadius: '8px', background: 'var(--orange)', color: '#fff', border: 'none', fontWeight: 700, fontSize: '14px', cursor: 'pointer', fontFamily: 'var(--font-body)' },
  ikincil: { padding: '10px 18px', borderRadius: '8px', background: '#fff', color: '#333', border: '1px solid #ddd', fontWeight: 600, fontSize: '14px', cursor: 'pointer', fontFamily: 'var(--font-body)' },
  kod: { background: '#1a1612', color: '#f5efe8', padding: '16px 18px', borderRadius: '10px', overflowX: 'auto', fontSize: '13px', lineHeight: 1.6, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', whiteSpace: 'pre', margin: 0, maxHeight: '520px' },
}
