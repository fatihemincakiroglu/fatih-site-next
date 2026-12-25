import __si from '../styles/si/pages/rehber.module.css'
import { enYol } from '../lib/en-sluglar'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';
import LeadMagnet from '../components/LeadMagnet';
import { YAYINDAKI_REHBER_SLUGS } from '../lib/content-index';
import { REHBER_LISTE } from '../lib/rehber-liste';

// Liste: lib/rehber-liste.js (yalnızca başlık/özet; içerikler istemciye gitmez)
const TUM_REHBERLER_LISTE = REHBER_LISTE;

// Yalnızca gerçek içeriği yazılmış rehberler listelenir / indekslenir.
// Yeni rehber yayına alınca lib/content-index.js -> YAYINDAKI_REHBER_SLUGS'a eklenir.
const REHBERLER = TUM_REHBERLER_LISTE.filter(r => YAYINDAKI_REHBER_SLUGS.includes(r.slug))

const KATEGORILER = {
  tr: ['Tümü', 'Strateji', 'Teknik', 'AI & GEO', 'Ölçüm'],
  en: ['All', 'Strategy', 'Technical', 'AI & GEO', 'Measurement'],
};
// Maps the localized category label back to the canonical (TR) key stored on each item
const KAT_EN_TO_TR = {
  'All': 'Tümü', 'Strategy': 'Strateji', 'Technical': 'Teknik',
  'AI & GEO': 'AI & GEO', 'Measurement': 'Ölçüm',
};
const KAT_RENK = {
  Teknik: { bg: '#e0f2fe', color: '#0369a1' },
  Strateji: { bg: '#f3e8ff', color: '#7c3aed' },
  'Ölçüm': { bg: '#dcfce7', color: '#15803d' },
  'AI & GEO': { bg: '#e0f2fe', color: '#0284c7' },
};

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const kategoriler = isEn ? KATEGORILER.en : KATEGORILER.tr
  const [aktifKat, setAktifKat] = useState(kategoriler[0]);
  const [arama, setArama] = useState('');

  // Normalize the active filter back to the canonical (TR) category key used on REHBERLER items
  const aktifKatTr = isEn ? (aktifKat === 'All' ? 'Tümü' : (KAT_EN_TO_TR[aktifKat] || aktifKat)) : aktifKat

  let filtered = aktifKatTr === 'Tümü' ? REHBERLER : REHBERLER.filter(r => r.kategori === aktifKatTr);
  if (arama) filtered = filtered.filter(r => {
    const l = isEn ? r.en : r.tr
    return l.baslik.toLowerCase().includes(arama.toLowerCase()) || l.ozet.toLowerCase().includes(arama.toLowerCase())
  });

  const t = isEn ? {
    eyebrow: 'GUIDES', h1a: 'SEO Knowledge', h1b: 'Guides',
    intro: `${REHBERLER.length} comprehensive guides on technical SEO, GEO and digital marketing. Each on its own page, with detailed content.`,
    searchPh: 'Search guides...', countSuffix: 'guides', cta: 'Read guide →',
    breadcrumbHome: 'Home', breadcrumbSelf: 'Guides',
  } : {
    eyebrow: 'REHBER', h1a: 'SEO Bilgi', h1b: 'Rehberleri',
    intro: `Teknik SEO, GEO ve dijital pazarlama hakkında ${REHBERLER.length} kapsamlı rehber. Her biri ayrı sayfada, detaylı içerikle.`,
    searchPh: 'Rehberlerde ara...', countSuffix: 'rehber', cta: 'Rehberi oku →',
    breadcrumbHome: 'Ana Sayfa', breadcrumbSelf: 'Rehber',
  }

  return (
    <>
      <Head>
        <title>{isEn ? 'SEO Guides | Fatih Emin Çakıroğlu' : 'SEO Rehberleri | Fatih Emin Çakıroğlu'}</title>
        <meta name="description" content={isEn ? 'Step-by-step guides on technical SEO, GEO, backlink building and content strategy. Actionable tactics to boost your organic search visibility.' : 'Teknik SEO, GEO, backlink inşası ve içerik stratejisi için adım adım rehberler. Uygulanabilir taktiklerle organik görünürlüğünüzü artırın.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/guides' : 'https://fatihemincakiroglu.com/rehber'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "CollectionPage", "name": isEn ? "SEO Guides" : "SEO Rehberleri", "url": isEn ? "https://fatihemincakiroglu.com/en/guides" : "https://fatihemincakiroglu.com/rehber", "description": isEn ? "Comprehensive guides on technical SEO, GEO, backlinks and content strategy." : "Teknik SEO, GEO, backlink ve içerik stratejisi hakkında kapsamlı rehberler.", "author": {"@id": "https://fatihemincakiroglu.com/#person"}}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": t.breadcrumbHome, "item": "https://fatihemincakiroglu.com"}, {"@type": "ListItem", "position": 2, "name": t.breadcrumbSelf, "item": isEn ? "https://fatihemincakiroglu.com/en/guides" : "https://fatihemincakiroglu.com/rehber"}]}) }} />
      </Head>

      <div className={__si.s6XCpt9}>
        {/* Breadcrumb */}
        <div className={__si.swm5nIU}>
          <div className={__si.s2Ax4pw}>
            <Link className={__si.srq4xF1} href={isEn ? '/en' : '/'}>{t.breadcrumbHome}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumbSelf}</span>
          </div>
        </div>

        <div className={__si.s2p2fCK}>
          <div className={__si.swj1Pn6}>
            <span className={__si.s35CxhV}>{t.eyebrow}</span>
            <h1 className={__si.snGY7yR}>
              {t.h1a} <span className={__si.sxZGVjx}>{t.h1b}</span>
            </h1>
            <p className={__si.sJj8rOK}>{t.intro}</p>
          </div>
        </div>

        <div className={__si.sI0e29P}>
          {/* Kontroller */}
          <div className={__si.sU8AWx9}>
            <div className={__si.sr9tdLx}>
              <span className={__si.sFWNWj3}>🔍</span>
              <input className={__si.sjxCW9K} type="text" placeholder={t.searchPh} value={arama} onChange={e => setArama(e.target.value)} />
            </div>
            <div className={__si.sRUwiHs}>
              {kategoriler.map(k => (
                <button className={__si.sIlVnfl} key={k} onClick={() => setAktifKat(k)} style={{ borderRadius: '20px', background: aktifKat === k ? 'var(--orange)' : '#fff', color: aktifKat === k ? '#fff' : '#555', border: aktifKat === k ? 'none' : '1px solid #eee', fontWeight: aktifKat === k ? 700 : 400 }}>{k}</button>
              ))}
            </div>
            <span className={__si.sQbtRtK}>{filtered.length} {t.countSuffix}</span>
          </div>

          {/* Grid - tıklandığında ayrı sayfaya */}
          <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {filtered.map((r, i) => {
              const renk = KAT_RENK[r.kategori] || { bg: '#f5f5f5', color: '#555' };
              const l = isEn ? r.en : r.tr
              const kategoriLabel = isEn
                ? (Object.keys(KAT_EN_TO_TR).find(k => KAT_EN_TO_TR[k] === r.kategori) || r.kategori)
                : r.kategori
              return (
                <Link className={__si.sGQ8JzO} key={i} href={isEn ? enYol(r.slug) : `/${r.slug}`}>
                  <div className={__si.sbQcVMy}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.07)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div className={__si.ss5yLb4}>
                      <span className={__si.szOBEH2}>{r.ikon}</span>
                      <span className={__si.szxk59D} style={{ background: renk.bg, color: renk.color }}>{kategoriLabel}</span>
                    </div>
                    <div className={__si.sdGYoLx}>{r.no}</div>
                    <h3 className={__si.s8QxkDi}>{l.baslik}</h3>
                    <p className={__si.sg6oS0s}>{l.ozet}</p>
                    <span className={__si.s4N30YY}>{t.cta}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className={__si.sH0do1r}>
            <LeadMagnet isEn={isEn} />
          </div>
        </div>
      </div>
    </>
  );
}

