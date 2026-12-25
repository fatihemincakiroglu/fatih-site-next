import __si from '../../styles/si/pages/rehber/[slug].module.css'
import { enYol } from '../../lib/en-sluglar'
import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import AiOzetle from '../../components/AiOzetle';
import { getRehberMeta, ayYil } from '../../lib/blog-meta';
import YazarFoto from '../../components/YazarFoto';
import LeadMagnet from '../../components/LeadMagnet';
import { sayfaninListesi } from '../../lib/kontrol-listeleri';
import { renderInline, renderBlok } from '../../components/IcerikBlok';
import { rehberStaticPaths, rehberStaticProps } from '../../lib/rehber-icerikler';
import { REHBER_LISTE } from '../../lib/rehber-liste';
import { ILGILI_REHBERLER, getRehberKapak } from '../../lib/ilgili-icerik';

const KAT_RENK = {
  'Teknik':        { bg: '#e0f2fe', color: '#0369a1', accent: '#0ea5e9' },
  'Strateji':      { bg: '#f3e8ff', color: '#7c3aed', accent: '#8b5cf6' },
  'Ölçüm':         { bg: '#dcfce7', color: '#15803d', accent: '#16a34a' },
  'AI & GEO':      { bg: '#eef2ff', color: '#4338ca', accent: '#6366f1' },
  'Ölçüm & İçerik':{ bg: '#fce7f3', color: '#be185d', accent: '#ec4899' },
}

export default function Page(props) {
  const router = useRouter()
  const slug = props.slug || router.query.slug
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')

  // İçerik getStaticProps'tan gelir (yalnızca bu rehber, yalnızca bu dil).
  const veri = props.veri || null
  const renk = KAT_RENK[veri?.kategori] || { bg: '#f5f5f5', color: '#555', accent: '#888' }
  const bolumler = (veri ? (isEn ? veri.bolumler_en : veri.bolumler_tr) : []) || []
  const baslik = veri ? (isEn ? veri.baslik_en : veri.baslik_tr) : ''
  const sss = (veri ? (isEn ? veri.sss_en : veri.sss_tr) : null) || []
  const metaBaslik = (veri && (isEn ? veri.meta_baslik_en : veri.meta_baslik_tr)) || baslik
  // Meta başlık biçimi: "Konu | SEO Rehberi" (en fazla 54 karakter, iki nokta yok)
  const sayfaBasligi = `${metaBaslik} | ${isEn ? 'SEO Guide' : 'SEO Rehberi'}`
  // İlgili rehberler: lib/ilgili-icerik.js (elle seçilmiş), eksikse aynı kategori
  const digerRehberler = REHBER_LISTE.filter(r => r.slug !== slug)
  const seciliRehberler = (ILGILI_REHBERLER[slug] || []).map(s => digerRehberler.find(r => r.slug === s)).filter(Boolean)
  const ilgiliRehberler = [
    ...seciliRehberler,
    ...digerRehberler.filter(r => r.kategori === veri?.kategori && !seciliRehberler.includes(r)),
  ].slice(0, 3)

  const [aktifBolum, setAktifBolum] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (isMobile) return
    const observer = new IntersectionObserver(
      entries => { entries.forEach(entry => { if (entry.isIntersecting) { const idx = parseInt(entry.target.id.replace('bolum-', '')); if (!isNaN(idx)) setAktifBolum(idx) } }) },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    )
    const els = document.querySelectorAll('[id^="bolum-"]')
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [bolumler, isMobile])

  const canonicalUrl = isEn
    ? `https://fatihemincakiroglu.com${enYol(slug)}`
    : `https://fatihemincakiroglu.com/${slug}`
  const mdUrl = `${canonicalUrl}.md`
  const meta = getRehberMeta(slug)
  const metaDesc = (veri && (isEn ? veri.meta_desc_en : veri.meta_desc_tr)) || `${baslik}-${isEn ? 'Comprehensive guide by Fatih Emin Çakıroğlu. Strategy, technical details and implementation steps.' : 'Fatih Emin Çakıroğlu\'nun hazırladığı kapsamlı rehber. Strateji, teknik detaylar ve uygulama adımları.'}`

  // Article şeması. Yazar ve yayıncı, _document.js'teki global Person
  // grafiğine @id ile bağlanır. Tarihler: lib/blog-meta.js → REHBER_META
  // Kapak görseli: public/images/rehber/<slug>.png (tools/kapak_uret.py ile üretildi).
  // Makale kartının en üstünde gösterilir ve paylaşım görseli (og:image) olarak kullanılır.
  const kapak = getRehberKapak(slug, isEn)
  const kapakUrl = `https://fatihemincakiroglu.com${kapak}`
  const KapakGorseli = (
    <figure style={{ margin: isMobile ? '0 0 24px' : '0 0 36px' }}>
      <Image src={kapak} alt={baslik} width={1280} height={720} priority
        sizes="(max-width: 768px) 100vw, 760px"
        style={{ width: '100%', height: 'auto', display: 'block', borderRadius: isMobile ? '10px' : '12px' }} />
    </figure>
  )

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonicalUrl}#article`,
    mainEntityOfPage: canonicalUrl,
    headline: baslik,
    description: metaDesc,
    image: kapakUrl,
    inLanguage: isEn ? 'en' : 'tr-TR',
    articleSection: veri?.kategori,
    ...(meta?.yayin && { datePublished: meta.yayin }),
    ...((meta?.guncelleme || meta?.yayin) && { dateModified: meta.guncelleme || meta.yayin }),
    author: {
      '@type': 'Person',
      '@id': 'https://fatihemincakiroglu.com/#person',
      name: 'Fatih Emin Çakıroğlu',
      url: `https://fatihemincakiroglu.com${isEn ? '/en/about' : '/hakkimda'}`,
      image: 'https://fatihemincakiroglu.com/images/fatih-emin-cakiroglu.jpg',
      sameAs: ['https://www.linkedin.com/in/fatihemincakiroglu/'],
    },
    publisher: { '@id': 'https://fatihemincakiroglu.com/#person' },
  }

  const faqSchema = sss.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: sss.map(f => ({
      '@type': 'Question',
      name: f.s,
      acceptedAnswer: { '@type': 'Answer', text: f.c.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '') },
    })),
  } : null

  const sssBaslik = isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'

  const TOC = (
    <div className={__si.sLupjMx}>
      <div className={__si.sgRQ1FJ}>
        <span className={__si.sxY4vlZ} style={{ background: renk.accent || 'var(--orange)' }}></span>
        <span className={__si.sS8aB6q}>
          {isEn ? 'CONTENTS' : 'İÇİNDEKİLER'}
        </span>
      </div>
      {bolumler.map((b, i) => (
        <a className={__si.s8COwMv} key={i} href={`#bolum-${i}`} style={{ background: !isMobile && aktifBolum === i ? `${renk.accent}12` : 'transparent' }}>
          <span className={__si.s6dx1nX} style={{ color: !isMobile && aktifBolum === i ? renk.accent : '#767676' }}>{String(i + 1).padStart(2, '0')}</span>
          <span className={__si.sA2lhvG} style={{ color: !isMobile && aktifBolum === i ? renk.accent : '#555', fontWeight: !isMobile && aktifBolum === i ? 600 : 400 }}>{b.baslik || (isEn ? 'Introduction' : 'Giriş')}</span>
        </a>
      ))}
      {sss.length > 0 && (
        <a className={__si.sksL4rG} href="#sss">
          <span className={__si.s9xT4lk}>{String(bolumler.length + 1).padStart(2, '0')}</span>
          <span className={__si.saHwNxx}>{sssBaslik}</span>
        </a>
      )}
    </div>
  )

  // SSS + ilgili rehberler: makalenin sonunda (mobil ve masaüstü ortak)
  const SonBolum = (
    <>
      <div className={__si.s202QCf}>
        <LeadMagnet isEn={isEn} compact liste={sayfaninListesi(slug).id} />
      </div>
      {sss.length > 0 && (
        <section className={__si.sgOTl3o} id="sss">
          <h2 className={__si.sNXdLlx} style={{ fontSize: isMobile ? '17px' : '20px' }}>
            <span className={__si.sZjxjMY} style={{ background: renk.accent || 'var(--orange)' }}></span>
            {sssBaslik}
          </h2>
          {sss.map((f, i) => (
            <div className={__si.s7fFxl0} key={i}>
              <h3 className={__si.s8Jxo1z}>{f.s}</h3>
              <p className={__si.sd7ZTSZ}>{renderInline(f.c)}</p>
            </div>
          ))}
        </section>
      )}
      {ilgiliRehberler.length > 0 && (
        <section className={__si.sY0t835}>
          <h2 className={__si.sfdnrd6} style={{ fontSize: isMobile ? '17px' : '20px' }}>
            {isEn ? 'Related guides' : 'İlgili rehberler'}
          </h2>
          <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))' }}>
            {ilgiliRehberler.map(r => {
              const l = isEn ? r.en : r.tr
              return (
                <Link className={__si.sahxEM5} key={r.slug} href={isEn ? enYol(r.slug) : `/${r.slug}`}>
                  <div className={__si.sFSFSad} style={{ position: 'relative' }}>
                    <Image src={getRehberKapak(r.slug, isEn)} alt={l.baslik} fill sizes="(max-width: 768px) 100vw, 300px" style={{ objectFit: 'cover' }} />
                  </div>
                  <div className={__si.smdvU5l}>
                    <div className={__si.sxUiA1X}>{l.baslik}</div>
                    <div className={__si.sqmkycY}>{l.ozet}</div>
                    <span className={__si.sSJyDG6}>{isEn ? 'Read the guide →' : 'Rehberi oku →'}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </>
  )

  const AuthorCard = (
    <div className={__si.svz4x6Z}>
      <div className={__si.svVkcBH}>
        <YazarFoto size={44} />
        <div>
          <div className={__si.sG9bqgr}>Fatih Emin Çakıroğlu</div>
          <div className={__si.svMI5sx}>{isEn ? 'SEO Expert · Istanbul' : 'SEO Uzmanı · İstanbul'}</div>
        </div>
      </div>
      <p className={__si.sQAvgwy}>
        {isEn ? '8+ years of SEO and digital marketing expertise.' : '8+ yıl deneyimli SEO ve dijital pazarlama danışmanı.'}
      </p>
      <a className={__si.s5x5BsS} href="https://www.linkedin.com/in/fatihemincakiroglu/" target="_blank" rel="noreferrer">LinkedIn →</a>
    </div>
  )

  const CTACard = (
    <div className={__si.s3gLR8h}>
      <div className={__si.spSXtyR}>
        {isEn ? 'FREE CONSULTING' : 'ÜCRETSİZ DANIŞMA'}
      </div>
      <h3 className={__si.sFjQOHI}>
        {isEn ? 'Want help applying this?' : 'Bu konuda yardım almak ister misiniz?'}
      </h3>
      <Link className={__si.sCxIodf} href={isEn ? '/en/contact' : '/iletisim'}>
        {isEn ? 'Get in Touch →' : 'İletişime Geç →'}
      </Link>
    </div>
  )


  // Hook'lardan sonra: React hook sırası bozulmasın diye erken return burada.
  if (!slug || !veri) return null

  return (
    <>
      <Head>
        <title>{sayfaBasligi}</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" key="og-type" />
        <meta property="article:author" content="Fatih Emin Çakıroğlu" key="article-author" />
        <meta property="og:image" content={kapakUrl} key="og-image" />
        <meta property="og:image:width" content="1280" key="og-image-width" />
        <meta property="og:image:height" content="720" key="og-image-height" />
        <meta property="og:image:alt" content={baslik} key="og-image-alt" />
        <meta name="twitter:image" content={kapakUrl} key="twitter-image" />
        <link rel="alternate" type="text/markdown" href={mdUrl} title={isEn ? 'Markdown version' : 'Markdown sürümü'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
        {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":isEn?"Home":"Ana Sayfa","item":"https://fatihemincakiroglu.com"},{"@type":"ListItem","position":2,"name":isEn?"Guides":"Rehber","item":`https://fatihemincakiroglu.com/${isEn?'en/guides':'rehber'}`},{"@type":"ListItem","position":3,"name":baslik,"item":canonicalUrl}] }) }} />
      </Head>

      <div className={__si.ss0dkAY}>

        {/* Breadcrumb */}
        <div className={__si.s41ibU1}>
          <div className={__si.skQvbdN}>
            <Link className={__si.sFWNWj3} href={isEn ? '/en' : '/'}>{isEn ? 'Home' : 'Ana Sayfa'}</Link>
            <span>›</span>
            <Link className={__si.sFWNWj3} href={isEn ? '/en/guides' : '/rehber'}>{isEn ? 'Guides' : 'Rehber'}</Link>
            <span>›</span>
            <span className={__si.sN4H98x}>{baslik}</span>
          </div>
        </div>

        {/* Hero */}
        <div className={__si.sxG0DxA}>
          <div className={__si.sxxZpJA}>
            <Link className={__si.sUCnfRg} href={isEn ? '/en/guides' : '/rehber'}>
              ← {isEn ? 'All Guides' : 'Tüm Rehberler'}
            </Link>
            <div className={__si.sawaz8B}>
              <span className={__si.s9MVYXx} style={{ background: renk.bg, color: renk.color }}>{veri.kategori}</span>
              <span className={__si.sZqa8O0}>· {isEn ? 'SEO Guide' : 'SEO Rehberi'}</span>
              {meta && <span className={__si.sZqa8O0}>· {isEn ? 'Updated' : 'Son güncelleme'}: {ayYil(meta.guncelleme || meta.yayin, isEn)}</span>}
            </div>
            <h1 className={__si.sgxPeDK}>{baslik}</h1>
            <div className={__si.s8mXtN7}>
              <YazarFoto size={36} />
              <div>
                <div className={__si.sPxCzi4}>Fatih Emin Çakıroğlu</div>
                <div className={__si.svMI5sx}>{isEn ? 'SEO & Digital Marketing Expert' : 'SEO & Dijital Pazarlama Uzmanı'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: TOC → Article → Author → CTA */}
        {isMobile ? (
          <div className={__si.s4Feri1}>
            {TOC}
            <div className={__si.scHlmo0}>
              {KapakGorseli}
              <AiOzetle url={canonicalUrl} baslik={baslik} isEn={isEn} isMobile={isMobile} tur="rehber" />
              {bolumler.map((b, bi) => (
                <div className={__si.slkMuoK} key={bi} id={`bolum-${bi}`} style={{ marginBottom: bi < bolumler.length - 1 ? '36px' : '0' }}>
                  {b.baslik && (
                    <h2 className={__si.snUTbT2}>
                      <span className={__si.say2rin} style={{ background: renk.accent || 'var(--orange)' }}></span>
                      {b.baslik}
                    </h2>
                  )}
                  {b.paragraflar.map((p, pi) => renderBlok(p, pi, true, pi < b.paragraflar.length - 1 ? '12px' : '0'))}
                </div>
              ))}
              {SonBolum}
            </div>
            {AuthorCard}
            {CTACard}
          </div>
        ) : (
          /* DESKTOP: Sidebar left, article right */
          <div className={__si.sUsAS5t} style={{ display: 'grid', gridTemplateColumns: '260px minmax(0, 1fr)' }}>
            {/* Sidebar */}
            <div className={`sticky-sidebar ${__si.sFPdKXQ}`} style={{ position: 'sticky', top: 'calc(var(--nav-h) + 24px)' }}>
              {TOC}
              {AuthorCard}
              {CTACard}
            </div>
            {/* Article */}
            <div className={__si.sDUfmfC}>
              {KapakGorseli}
              <AiOzetle url={canonicalUrl} baslik={baslik} isEn={isEn} isMobile={isMobile} tur="rehber" />
              {bolumler.map((b, bi) => (
                <div className={__si.s1sJk8R} key={bi} id={`bolum-${bi}`} style={{ marginBottom: bi < bolumler.length - 1 ? '44px' : '0' }}>
                  {b.baslik && (
                    <h2 className={__si.s2hc4VY}>
                      <span className={__si.sZjxjMY} style={{ background: renk.accent || 'var(--orange)' }}></span>
                      {b.baslik}
                    </h2>
                  )}
                  {b.paragraflar.map((p, pi) => renderBlok(p, pi, false, pi < b.paragraflar.length - 1 ? '14px' : '0'))}
                </div>
              ))}
              {SonBolum}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
export const getStaticPaths = rehberStaticPaths
// TR sayfası; EN sayfası (pages/en/guides/[slug].js) rehberStaticProps('en') kullanır.
export const getStaticProps = rehberStaticProps('tr')
