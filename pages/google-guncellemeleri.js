import __si from '../styles/si/pages/google-guncellemeleri.module.css'
import Head from 'next/head'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { renderInline } from '../components/IcerikBlok'
import IlgiliRehberler from '../components/IlgiliRehberler'

// Google güncellemeleri günlüğü - TR: /google-guncellemeleri, EN: /en/google-updates
// Veri: lib/google-guncellemeleri.json (her kayıtta resmi kaynak URL'si).
// Yeni güncelleme: JSON'daki "kayitlar" dizisinin başına ekleyin, "son_kontrol" tarihini güncelleyin.

const BASE = 'https://fatihemincakiroglu.com'

const TURLER = {
  core: { tr: 'Çekirdek', en: 'Core', renk: '#e8560a', bg: '#fff7ed' },
  spam: { tr: 'Spam', en: 'Spam', renk: '#dc2626', bg: '#fef2f2' },
  icerik: { tr: 'İçerik', en: 'Content', renk: '#0ea5e9', bg: '#f0f9ff' },
  politika: { tr: 'Politika', en: 'Policy', renk: '#7c3aed', bg: '#f5f3ff' },
  'yapay-zeka': { tr: 'Yapay zekâ', en: 'AI search', renk: '#4f46e5', bg: '#eef2ff' },
  olcum: { tr: 'Ölçüm / araç', en: 'Metrics / tools', renk: '#15803d', bg: '#f0fdf4' },
}

const tarihMetni = (iso, isEn) => (iso
  ? new Intl.DateTimeFormat(isEn ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${iso}T12:00:00Z`))
  : '')

export default function GoogleGuncellemeleri({ isEn = false, veri }) {
  const [filtre, setFiltre] = useState('hepsi')
  const canonical = `${BASE}${isEn ? '/en/google-updates' : '/google-guncellemeleri'}`
  const kayitlar = veri.kayitlar
  const gorunen = useMemo(() => (filtre === 'hepsi' ? kayitlar : kayitlar.filter(k => k.tur === filtre)), [filtre, kayitlar])
  const yillar = useMemo(() => {
    const m = new Map()
    for (const k of gorunen) {
      const y = (k.baslangic || '').slice(0, 4)
      if (!m.has(y)) m.set(y, [])
      m.get(y).push(k)
    }
    return [...m.entries()]
  }, [gorunen])
  const mevcutTurler = Object.keys(TURLER).filter(tur => kayitlar.some(k => k.tur === tur))
  const duz = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')

  const t = isEn ? {
    title: 'Google Algorithm Updates Log (2023-2026)',
    desc: 'Every confirmed Google core, spam and policy update and AI search milestone since 2023, with dates, official sources and what site owners should do.',
    h1: 'Google Updates Log',
    son: 'Last checked',
    hepsi: 'All', kaynak: 'Official source ↗', ne: 'What to do', devam: 'ongoing / end not announced',
  } : {
    title: 'Google Algoritma Güncellemeleri Günlüğü (2023-2026) | Fatih Emin Çakıroğlu',
    desc: "2023'ten bu yana Google'ın çekirdek, spam ve politika güncellemeleri ile AI arama gelişmeleri. Tarihler, resmi kaynaklar ve yapılması gerekenler.",
    h1: 'Google Güncellemeleri Günlüğü',
    son: 'Son kontrol',
    hepsi: 'Tümü', kaynak: 'Resmi kaynak ↗', ne: 'Ne yapmalı?', devam: 'devam ediyor / bitiş duyurulmadı',
  }
  const metaBaslik = t.title.length <= 70 ? t.title : t.title.replace(' | Fatih Emin Çakıroğlu', '')

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', '@id': `${canonical}#article`, headline: t.h1, description: t.desc, url: canonical,
        mainEntityOfPage: canonical, inLanguage: isEn ? 'en' : 'tr-TR', dateModified: veri.son_kontrol,
        author: { '@id': `${BASE}/#person` }, publisher: { '@id': `${BASE}/#person` },
        image: `${BASE}/og-image.jpg`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Ana Sayfa', item: isEn ? `${BASE}/en` : BASE },
          { '@type': 'ListItem', position: 2, name: t.h1, item: canonical },
        ],
      },
      ...(veri.sss?.length ? [{
        '@type': 'FAQPage', '@id': `${canonical}#faq`,
        mainEntity: veri.sss.map(f => ({ '@type': 'Question', name: f.s, acceptedAnswer: { '@type': 'Answer', text: duz(f.c) } })),
      }] : []),
    ],
  }

  return (
    <>
      <Head>
        <title>{metaBaslik}</title>
        <meta name="description" content={t.desc} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" key="og-type" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <div className={__si.s6XCpt9}>
        <header className={__si.sRQuyEZ}>
          <div className={__si.s9xUDo3}>
            <nav className={__si.seaRXDL} aria-label="breadcrumb">
              <Link className={__si.sFWNWj3} href={isEn ? '/en' : '/'}>{isEn ? 'Home' : 'Ana Sayfa'}</Link>
              <span className={__si.sZP0Oy4}>›</span>
              <span className={__si.sVra9rT} aria-current="page">{t.h1}</span>
            </nav>
            <h1 className={__si.sbcBQhQ}>{t.h1}</h1>
            <div className={__si.sZLjkk9}>{t.son}: <time dateTime={veri.son_kontrol}>{tarihMetni(veri.son_kontrol, isEn)}</time></div>
            {veri.giris.map((p, i) => <p className={__si.sOQJGfI} key={i}>{renderInline(p)}</p>)}
          </div>
        </header>

        <main className={__si.smBbxmI}>
          <div className={__si.spwdz5L} role="group" aria-label={isEn ? 'Filter by type' : 'Türe göre filtrele'}>
            {['hepsi', ...mevcutTurler].map(tur => {
              const aktif = filtre === tur
              const etiket = tur === 'hepsi' ? t.hepsi : (isEn ? TURLER[tur].en : TURLER[tur].tr)
              return (
                <button className={__si.sim9Q2a} key={tur} type="button" aria-pressed={aktif} onClick={() => setFiltre(tur)}
                  style={{ borderRadius: '20px', border: aktif ? '1px solid var(--orange)' : '1px solid #e5e5e5', background: aktif ? 'var(--orange)' : '#fff', color: aktif ? '#fff' : '#444' }}>
                  {etiket}
                </button>
              )
            })}
          </div>

          {yillar.map(([yil, liste]) => (
            <section className={__si.syhSrcc} key={yil} aria-labelledby={`yil-${yil}`}>
              <h2 className={__si.sHg9lue} id={`yil-${yil}`}>{yil}</h2>
              <ol className={__si.smQVS5Z} style={{ display: 'grid' }}>
                {liste.map(k => {
                  const tur = TURLER[k.tur] || TURLER.core
                  return (
                    <li className={__si.sfw74CZ} key={k.id} id={k.id} style={{ borderLeft: `4px solid ${tur.renk}` }}>
                      <div className={__si.sKOJ4t0}>
                        <span className={__si.sBMv29L} style={{ color: tur.renk, background: tur.bg }}>{isEn ? tur.en : tur.tr}</span>
                        <span className={__si.sh8UpUF}>
                          <time dateTime={k.baslangic}>{tarihMetni(k.baslangic, isEn)}</time>
                          {k.bitis ? <> -<time dateTime={k.bitis}>{tarihMetni(k.bitis, isEn)}</time></> : (k.tur === 'core' || k.tur === 'spam' ? ` (${t.devam})` : '')}
                        </span>
                      </div>
                      <h3 className={__si.sW49nhV}>{k.ad}</h3>
                      <p className={__si.sJm23xX}>{renderInline(k.ozet)}</p>
                      {k.ne_yapmali && (
                        <p className={__si.sYElfeb}>
                          <strong>{t.ne}</strong> {renderInline(k.ne_yapmali)}
                        </p>
                      )}
                      {k.kaynak && <a className={__si.s5x5BsS} href={k.kaynak} target="_blank" rel="noopener noreferrer">{t.kaynak}</a>}
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}

          {veri.sss?.length > 0 && (
            <section className={__si.sksSXkq}>
              <h2 className={__si.sxOKwa8}>{isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}</h2>
              {veri.sss.map((f, i) => (
                <div className={__si.sEVJjRi} key={i} style={{ borderTop: i ? '1px solid #f0ece6' : 'none' }}>
                  <h3 className={__si.sJzMV1G}>{f.s}</h3>
                  <p className={__si.sd7ZTSZ}>{renderInline(f.c)}</p>
                </div>
              ))}
            </section>
          )}
        </main>
        <IlgiliRehberler sluglar={['seo-raporlama', 'icerik-stratejisi', 'teknik-seo']} isEn={isEn} stil={{ maxWidth: '920px', padding: '8px 16px 80px' }} />
      </div>
    </>
  )
}

export async function getStaticProps() {
  const { guncellemeVerisi } = await import('../lib/google-guncellemeleri')
  return { props: { isEn: false, veri: guncellemeVerisi('tr') } }
}
