import __si from '../../styles/si/pages/blog/[slug].module.css'
import { enYol } from '../../lib/en-sluglar'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { YAZILAR } from '../blog';
import { getBlogKapak } from '../../lib/blog-kapaklar';
import AiOzetle from '../../components/AiOzetle';
import { getBlogMeta, ayYil } from '../../lib/blog-meta';
import YazarFoto from '../../components/YazarFoto';
import { renderBlok, renderInline } from '../../components/IcerikBlok';
import IlgiliRehberler from '../../components/IlgiliRehberler';
import AjansOneriFormu from '../../components/AjansOneriFormu';
import AjansSerisi from '../../components/AjansSerisi';
import { ILGILI_YAZILAR, YAZI_REHBERLERI } from '../../lib/ilgili-icerik';
import LeadMagnet from '../../components/LeadMagnet';
import { sayfaninListesi } from '../../lib/kontrol-listeleri';
import { blogStaticPaths, blogStaticProps } from '../../lib/blog-icerikler';
import { isYayindaBlog } from '../../lib/content-index';

// İçerik: lib/blog-icerikler.js (yalnızca getStaticProps içinde kullanılır)


// Meta başlıktaki kategori adları (pages/blog.js KATEGORILER ile aynı)
// Meta başlığı H1 ile aynı olan yazılar (ajans ve araç listeleri)
const H1_META_AYNI = new Set([
  'turkiye-en-iyi-10-dijital-pazarlama-ajansi-2026',
  'turkiye-en-iyi-15-dijital-pazarlama-ajansi-2026',
  'turkiye-en-iyi-10-geo-ajansi-2026',
  'turkiye-en-iyi-15-geo-ajansi-2026',
  'turkiye-en-iyi-10-seo-ajansi-2026',
  'turkiye-en-iyi-15-seo-ajansi-2026',
  'turkiye-en-iyi-10-sosyal-medya-ajansi-2026',
  'turkiye-en-iyi-15-sosyal-medya-ajansi-2026',
  'turkiye-en-iyi-10-e-ticaret-ajansi-2026',
  'en-iyi-yapay-zeka-seo-araclari',
  'turkiye-en-iyi-10-web-tasarim-ajansi-2026',
  'en-iyi-wordpress-seo-eklentileri',
  'en-iyi-ucretsiz-seo-araclari',
  'en-iyi-siralama-takip-araclari',
  'en-iyi-backlink-analiz-araclari',
  'en-iyi-anahtar-kelime-araclari',
  'chatgpt-seo-promptlari',
])

const KATEGORI_ADI = {
  tr: { technical: 'Teknik SEO', geo: 'GEO', content: 'İçerik', backlink: 'Backlink', ecommerce: 'E-Ticaret', analytics: 'Analitik', local: 'Yerel SEO', strategy: 'Strateji' },
  en: { technical: 'Technical SEO', geo: 'GEO', content: 'Content', backlink: 'Backlink', ecommerce: 'E-Commerce', analytics: 'Analytics', local: 'Local SEO', strategy: 'Strategy' },
}

// Link kartı etiketi: blog yazısı mı, site sayfası mı?
const kartEtiketi = (url, isEn) => isYayindaBlog(url.replace(/^\/en/, '').replace(/^\//, ''))
  ? (isEn ? 'Read →' : 'Yazıyı oku →')
  : (isEn ? 'View page →' : 'Sayfaya git →')

export default function BlogPost(props) {
  const router = useRouter()
  const slug = props.slug || router.query.slug
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktifBolum, setAktifBolum] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // getStaticPaths yalnızca gerçek içeriği yazılmış slug'ları üretir,
  // dolayısıyla veri normalde her zaman doludur (savunmacı kontrol aşağıda).
  // İçerik getStaticProps'tan gelir (yalnızca bu yazı, yalnızca bu dil).
  const veri = props.veri || null
  const baslik = veri ? (isEn ? veri.baslik_en : veri.baslik_tr) : ''
  const metaBaslik = veri ? ((isEn ? veri.meta_baslik_en : veri.meta_baslik_tr) || baslik) : ''
  const bolumler = (veri ? (isEn ? veri.bolumler_en : veri.bolumler_tr) : []) || []
  const metaDesc = veri && (isEn ? veri.meta_desc_en : veri.meta_desc_tr)
    ? (isEn ? veri.meta_desc_en : veri.meta_desc_tr)
    : (bolumler[0]?.paragraflar?.[0]?.substring(0, 155) || '') + '...'
  const etiket = veri?.etiket || 'SEO'
  const sss = (veri ? (isEn ? veri.sss_en : veri.sss_tr) : null) || []
  const sssBaslik = isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'
  const sure = veri?.sure || '10'
  const canonicalUrl = `https://fatihemincakiroglu.com${isEn ? enYol(slug) : `/${slug}`}`
  // Meta başlık biçimi: "Konu | Kategori" (en fazla 54 karakter, iki nokta yok).
  // Konu: meta_baslik_tr/en; kategori: yazının blog kategorisi (pages/blog.js).
  const kategoriAdi = KATEGORI_ADI[isEn ? 'en' : 'tr'][YAZILAR.find(y => y.slug === slug)?.kategori] || 'Blog'
  // Bu yazılarda meta başlık H1 ile birebir aynıdır (" | Kategori" eki yok); liste başlıklarına ay ve yıl yazılır
  const sayfaBasligi = H1_META_AYNI.has(slug) ? baslik : `${metaBaslik} | ${kategoriAdi}`
  // Yayın ve güncelleme tarihleri: lib/blog-meta.js
  const meta = getBlogMeta(slug)
  const guncelleme = meta ? ayYil(meta.guncelleme || meta.yayin, isEn) : (isEn ? 'July 2026' : 'Temmuz 2026')
  const mdUrl = `https://fatihemincakiroglu.com${isEn ? enYol(slug) : `/${slug}`}.md`
  // Kapak görseli (opsiyonel): lib/blog-kapaklar.js. Yoksa site geneli og-image kullanılır.
  const kapak = getBlogKapak(slug, isEn)
  const kapakUrl = kapak ? `https://fatihemincakiroglu.com${kapak}` : null

  // İlgili rehberler ve yazılar: lib/ilgili-icerik.js (elle seçilmiş eşlemeler)
  const ilgiliRehberSluglari = YAZI_REHBERLERI[slug] || ['icerik-stratejisi', 'seo-raporlama', 'teknik-seo']
  const mevcutYazi = YAZILAR.find(y => y.slug === slug)
  const secili = (ILGILI_YAZILAR[slug] || []).map(s => YAZILAR.find(y => y.slug === s)).filter(Boolean)
  const ilgiliYazilar = [
    ...secili,
    ...YAZILAR.filter(y => y.slug !== slug && mevcutYazi && y.kategori === mevcutYazi.kategori && !secili.includes(y)),
  ].slice(0, 3)

  useEffect(() => {
    if (isMobile) return
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach(entry => { if (entry.isIntersecting) { const idx = parseInt(entry.target.dataset.bolum); if (!isNaN(idx)) setAktifBolum(idx) } }) },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    )
    const els = document.querySelectorAll('[data-bolum]')
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [bolumler, isMobile])

  // Uzun içindekiler listesinde aktif başlığı listenin görünür alanında tut
  // (yalnızca liste kutusu kayar, sayfa kaymaz).
  useEffect(() => {
    if (isMobile) return
    const kutu = document.querySelector('[data-toc-scroll]')
    const oge = kutu?.querySelector(`a[data-toc="${aktifBolum}"]`)
    if (!kutu || !oge || kutu.scrollHeight <= kutu.clientHeight) return
    const ust = oge.offsetTop - kutu.offsetTop
    if (ust < kutu.scrollTop || ust + oge.offsetHeight > kutu.scrollTop + kutu.clientHeight) {
      kutu.scrollTo({ top: Math.max(0, ust - kutu.clientHeight / 3), behavior: 'smooth' })
    }
  }, [aktifBolum, isMobile])

  // Hook'lardan sonra: React hook sırası bozulmasın diye erken return burada.
  if (!slug || !veri) return null

  const TOC = (
    <div className={__si.szLxETV} style={{ marginBottom: isMobile ? '24px' : '16px' }}>
      <div className={__si.sgRQ1FJ}>
        <span className={__si.skbrNFg}></span>
        <span className={__si.sS8aB6q}>{isEn ? 'CONTENTS' : 'İÇİNDEKİLER'}</span>
      </div>
      <div className={__si.spbb5Zt} data-toc-scroll style={{ maxHeight: isMobile ? '320px' : '45vh' }}>
      {bolumler.map((b, i) => ({ b, i })).filter(x => x.b.baslik).map(({ b, i }, sira) => (
        <a className={__si.sd4QpJm} key={i} href={`#${b.id || `bolum-${i}`}`} data-toc={i}
          style={{ background: !isMobile && aktifBolum === i ? 'rgba(232,86,10,0.08)' : 'transparent' }}>
          <span className={__si.s6dx1nX} style={{ color: !isMobile && aktifBolum === i ? 'var(--orange)' : '#ccc' }}>{String(sira + 1).padStart(2, '0')}</span>
          <span className={__si.sA2lhvG} style={{ color: !isMobile && aktifBolum === i ? 'var(--orange)' : '#555', fontWeight: !isMobile && aktifBolum === i ? 600 : 400 }}>{b.baslik}</span>
        </a>
      ))}
      {sss.length > 0 && (
        <a className={__si.sksL4rG} href="#sss">
          <span className={__si.s85NkHB}>{String(bolumler.filter(b => b.baslik).length + 1).padStart(2, '0')}</span>
          <span className={__si.saHwNxx}>{sssBaslik}</span>
        </a>
      )}
      </div>
    </div>
  )

  const AuthorCard = (
    <div className={__si.szLxETV} style={{ marginTop: isMobile ? '24px' : '16px' }}>
      <div className={__si.svVkcBH}>
        <YazarFoto size={44} />
        <div>
          <div className={__si.sG9bqgr}>Fatih Emin Çakıroğlu</div>
          <div className={__si.svMI5sx}>{isEn ? 'SEO Expert · Istanbul' : 'SEO Uzmanı · İstanbul'}</div>
        </div>
      </div>
      <p className={__si.sQAvgwy}>{isEn ? '8+ years of SEO and digital marketing expertise.' : '8+ yıl deneyimli SEO ve dijital pazarlama danışmanı.'}</p>
      <a className={__si.s5x5BsS} href="https://www.linkedin.com/in/fatihemincakiroglu/" target="_blank" rel="noreferrer">LinkedIn →</a>
    </div>
  )

  const CTACard = (
    <div className={__si.s3gLR8h} style={{ marginTop: isMobile ? '24px' : '16px' }}>
      <div className={__si.spSXtyR}>{isEn ? 'FREE CONSULTING' : 'ÜCRETSİZ DANIŞMA'}</div>
      <h3 className={__si.sFjQOHI}>{isEn ? 'Want help with this topic?' : 'Bunu uygulamak ister misiniz?'}</h3>
      <Link className={__si.sCxIodf} href={isEn ? '/en/contact' : '/iletisim'}>{isEn ? 'Get in Touch →' : 'İletişime Geç →'}</Link>
    </div>
  )

  // Kapak görseli: makale kartının en üstünde. Sayfanın LCP öğesi olduğu için
  // priority ile önceden yüklenir; width/height oranı CLS'yi önler.
  const KapakGorseli = kapak ? (
    <figure style={{ margin: isMobile ? '0 0 24px' : '0 0 36px' }}>
      <Image
        src={kapak}
        alt={baslik}
        width={1280}
        height={720}
        priority
        sizes="(max-width: 768px) 100vw, 720px"
        style={{ width: '100%', height: 'auto', display: 'block', borderRadius: isMobile ? '10px' : '12px' }}
      />
    </figure>
  ) : null

  // Article (BlogPosting) şeması. Yazar ve yayıncı, _document.js'teki
  // global Person grafiğine @id ile bağlanır.
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl}#article`,
    mainEntityOfPage: canonicalUrl,
    headline: baslik.length > 110 ? baslik.slice(0, 107) + '...' : baslik,
    description: metaDesc,
    image: kapakUrl || 'https://fatihemincakiroglu.com/og-image.jpg',
    inLanguage: isEn ? 'en' : 'tr-TR',
    articleSection: etiket,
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

  // Ajans listeleri: listedeki kuruluşlar sıralı liste olarak işaretlenir (alfabetik, sıralama değildir)
  const ajansListe = (isEn ? veri?.itemlist_en : veri?.itemlist_tr) || null
  const itemListSchema = ajansListe ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${canonicalUrl}#liste`,
    name: baslik,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: ajansListe.length,
    itemListElement: ajansListe.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${canonicalUrl}#${a.id}`,
      item: { '@type': 'Organization', name: a.isim, ...(a.url ? { url: a.url } : {}) },
    })),
  } : null

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Ana Sayfa', item: `https://fatihemincakiroglu.com${isEn ? '/en' : ''}` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `https://fatihemincakiroglu.com${isEn ? '/en/blog' : '/blog'}` },
      { '@type': 'ListItem', position: 3, name: baslik, item: canonicalUrl },
    ],
  }

  // Makalenin ortasına yakın bir yerde gösterilecek bağlamsal CTA
  // SSS bölümü (yeni yazılarda sss_tr / sss_en; eski yazılarda yok)
  const SssBolumu = sss.length > 0 ? (
    <section className={__si.sgOTl3o} id="sss">
      <h2 className={__si.sanFIq9} style={{ fontSize: isMobile ? '17px' : '20px' }}>
        <span className={__si.sZfhg6B}></span>
        {sssBaslik}
      </h2>
      {sss.map((f, i) => (
        <div className={__si.s7fFxl0} key={i}>
          <h3 className={__si.s8Jxo1z}>{f.s}</h3>
          <p className={__si.sd7ZTSZ}>{renderInline(f.c)}</p>
        </div>
      ))}
    </section>
  ) : null

  const midCtaIndex = bolumler.length >= 4 ? Math.floor(bolumler.length / 2) - 1 : -1
  // Yazının sonunda konuya uygun ücretsiz kontrol listesi (lib/kontrol-listeleri.js)
  const IndirmeKutusu = (
    <div className={__si.s202QCf}>
      <LeadMagnet isEn={isEn} compact liste={sayfaninListesi(slug).id} />
    </div>
  )
  const MidArticleCTA = (
    <div className={__si.sXzlnw2}>
      <div className={__si.sZlE1P5}>💡</div>
      <div className={__si.s3zu2w0}>
        <div className={__si.sMzPSHk}>
          {isEn ? 'Made it this far? You might be dealing with this yourself.' : 'Bu noktaya kadar geldiyseniz, muhtemelen bununla kendiniz uğraşıyorsunuzdur.'}
        </div>
        <div className={__si.seXsDz4}>
          {isEn ? 'Let\'s talk about how this applies to your site (free, no obligation).' : 'Bunun sizin sitenize nasıl uygulanacağını konuşalım. Ücretsiz, hiçbir taahhüt yok.'}
        </div>
      </div>
      <Link className={__si.sZAeQhy} href={isEn ? '/en/book-a-call' : '/randevu'}>
        {isEn ? 'Book a free call →' : 'Ücretsiz görüşme al →'}
      </Link>
    </div>
  )

  return (
    <>
      <Head>
        <title>{sayfaBasligi}</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" type="text/markdown" href={mdUrl} title={isEn ? 'Markdown version' : 'Markdown sürümü'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
        {itemListSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />}
        {/* og:title / og:description / og:url _document.js'te merkezî üretilir. */}
        <meta property="og:type" content="article" key="og-type" />
        {meta?.yayin && <meta property="article:published_time" content={meta.yayin} key="article-published" />}
        {meta && <meta property="article:modified_time" content={meta.guncelleme || meta.yayin} key="article-modified" />}
        <meta property="article:author" content="Fatih Emin Çakıroğlu" key="article-author" />
        <meta property="article:section" content={etiket} key="article-section" />
        {kapakUrl && <meta property="og:image" content={kapakUrl} key="og-image" />}
        {kapakUrl && <meta property="og:image:width" content="1280" key="og-image-width" />}
        {kapakUrl && <meta property="og:image:height" content="720" key="og-image-height" />}
        {kapakUrl && <meta property="og:image:alt" content={baslik} key="og-image-alt" />}
        {kapakUrl && <meta name="twitter:image" content={kapakUrl} key="twitter-image" />}
      </Head>

      <div className={__si.s6XCpt9}>
        {/* Breadcrumb */}
        <div className={__si.s41ibU1}>
          <div className={__si.sVRG4NV}>
            <Link className={__si.srq4xF1} href={isEn ? "/en" : "/"}>{isEn ? 'Home' : 'Ana Sayfa'}</Link>
            <span className={__si.swK1RP6}>›</span>
            <Link className={__si.srq4xF1} href={isEn ? '/en/blog' : '/blog'}>Blog</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.soJNDt8}>{baslik}</span>
          </div>
        </div>

        {/* Hero */}
        <div className={__si.sxG0DxA}>
          <div className={__si.sxxZpJA}>
            <div className={__si.sawaz8B}>
              <span className={__si.sH4R6bV}>{etiket}</span>
              <span className={__si.svMI5sx}>{sure} {isEn ? 'min read' : 'dk okuma'}</span>
              <span className={__si.ssdDrDm}>·</span>
              <span className={__si.svMI5sx}>🔄 {isEn ? 'Updated' : 'Son güncelleme'}: {guncelleme}</span>
            </div>
            <h1 className={__si.sgxPeDK}>{baslik}</h1>
            <div className={__si.s8mXtN7}>
              <YazarFoto size={36} />
              <div>
                <div className={__si.sPxCzi4}>Fatih Emin Çakıroğlu</div>
                <div className={__si.svMI5sx}>{isEn ? 'SEO Expert · Istanbul' : 'SEO Uzmanı · İstanbul'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: TOC → Article → Author → CTA */}
        {isMobile ? (
          <div className={__si.s4Feri1}>
            {TOC}
            <div className={__si.sFw0FHH}>
              <AiOzetle url={canonicalUrl} baslik={baslik} isEn={isEn} isMobile={isMobile} sure={sure} />
              {KapakGorseli}
              {bolumler.map((b, bi) => (
                <div className={__si.slkMuoK} key={bi} id={b.id || `bolum-${bi}`} data-bolum={bi} style={{ marginBottom: bi < bolumler.length - 1 ? '36px' : '0' }}>
                  {b.baslik && <h2 className={__si.sWXRC1x}>
                    <span className={__si.sBUKGvm}></span>{b.baslik}
                  </h2>}
                  {b.paragraflar.map((p, pi) => renderBlok(p, pi, true, pi < b.paragraflar.length - 1 ? '14px' : (b.linkler ? '18px' : '0')))}
                  {b.linkler && (
                    <div className={__si.sHmiQOe} style={{ display: 'grid', gridTemplateColumns: '1fr' }}>
                      {b.linkler.map((l, li) => (
                        <div className={__si.sPyedfM} key={li}>
                          <div className={__si.s3zu2w0}>
                            <div className={__si.sMzPSHk}>{l.isim}</div>
                            <div className={__si.s0ex8Fw}>{l.aciklama}</div>
                          </div>
                          {l.url && (
                            /* İç linkler (/ ile başlayan) nofollow veya yeni sekme almaz:
                               kendi sayfalarımıza nofollow vermek link akışını boşa harcar. */
                            l.url.startsWith('/') ? (
                              <Link className={__si.sx0uiTa} href={l.url}>
                                {kartEtiketi(l.url, isEn)}
                              </Link>
                            ) : (
                              <a className={__si.sx0uiTa} href={l.url} target="_blank" rel={l.dofollow ? 'noopener noreferrer' : 'nofollow noopener noreferrer'}>
                                {isEn ? 'Visit site →' : 'Siteyi ziyaret et →'}
                              </a>
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {bi === midCtaIndex && MidArticleCTA}
                </div>
              ))}
              {veri.ajans_listesi && <AjansOneriFormu isEn={isEn} isMobile={isMobile} sayfa={slug} />}
              {IndirmeKutusu}
              {SssBolumu}
              {veri.ajans_listesi && <AjansSerisi slug={slug} isEn={isEn} />}
            </div>
            {AuthorCard}
            {CTACard}
          </div>
        ) : (
          /* DESKTOP: 2-col layout */
          <div className={__si.sUsAS5t} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 280px' }}>
            <div className={__si.sDUfmfC}>
              <AiOzetle url={canonicalUrl} baslik={baslik} isEn={isEn} isMobile={isMobile} sure={sure} />
              {KapakGorseli}
              {bolumler.map((b, bi) => (
                <div className={__si.s1sJk8R} key={bi} id={b.id || `bolum-${bi}`} data-bolum={bi} style={{ marginBottom: bi < bolumler.length - 1 ? '44px' : '0' }}>
                  {b.baslik && <h2 className={__si.s31Kmkm}>
                    <span className={__si.sZfhg6B}></span>{b.baslik}
                  </h2>}
                  {b.paragraflar.map((p, pi) => renderBlok(p, pi, false, pi < b.paragraflar.length - 1 ? '14px' : (b.linkler ? '18px' : '0')))}
                  {b.linkler && (
                    <div className={__si.sHmiQOe} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                      {b.linkler.map((l, li) => (
                        <div className={__si.slF4MUV} key={li}>
                          <div className={__si.sG9bqgr}>{l.isim}</div>
                          <div className={__si.shRwB2T}>{l.aciklama}</div>
                          {l.url && (
                            l.url.startsWith('/') ? (
                              <Link className={__si.sNmjZyk} href={l.url}>
                                {kartEtiketi(l.url, isEn)}
                              </Link>
                            ) : (
                              <a className={__si.sNmjZyk} href={l.url} target="_blank" rel={l.dofollow ? 'noopener noreferrer' : 'nofollow noopener noreferrer'}>
                                {isEn ? 'Visit site →' : 'Siteyi ziyaret et →'}
                              </a>
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {bi === midCtaIndex && MidArticleCTA}
                </div>
              ))}
              {veri.ajans_listesi && <AjansOneriFormu isEn={isEn} isMobile={isMobile} sayfa={slug} />}
              {IndirmeKutusu}
              {SssBolumu}
              {veri.ajans_listesi && <AjansSerisi slug={slug} isEn={isEn} />}
            </div>
            <div className={`sticky-sidebar ${__si.spK6kjG}`} style={{ position: 'sticky', top: 'calc(var(--nav-h) + 24px)' }}>
              {TOC}
              {AuthorCard}
              {CTACard}
            </div>
          </div>
        )}

        {/* Genişletilmiş Yazar Kutusu (E-E-A-T) - içeriğin hemen altında, tüm görünümlerde */}
        <div className={__si.s8tAX9R}>
          <div className={__si.sxpXgey}>
            <YazarFoto size={64} />
            <div className={__si.sZxl1J0}>
              <div className={__si.sD5JEXu}>{isEn ? 'ABOUT THE AUTHOR' : 'YAZAR HAKKINDA'}</div>
              <div className={__si.sdYxmvP}>Fatih Emin Çakıroğlu</div>
              <div className={__si.sHKRuva}>{isEn ? 'SEO & GEO Consultant · Istanbul' : 'SEO & GEO Danışmanı · İstanbul'}</div>
              <p className={__si.sxkkNhe}>
                {isEn
                  ? '8+ years of hands-on SEO and GEO experience across 150+ projects in e-commerce, SaaS, healthcare and local business sectors. Writes based on real client data, not theory.'
                  : '150+ projede e-ticaret, SaaS, sağlık ve yerel işletme sektörlerinde 8+ yıllık uygulamalı SEO ve GEO deneyimi. Teoriye değil, gerçek müşteri verilerine dayanarak yazıyor.'}
              </p>
              <div className={__si.sdvInvt}>
                <a className={__si.s5x5BsS} href="https://www.linkedin.com/in/fatihemincakiroglu/" target="_blank" rel="noreferrer">LinkedIn →</a>
                <Link className={__si.s5x5BsS} href={isEn ? '/en/about' : '/hakkimda'}>{isEn ? 'Full bio →' : 'Tüm özgeçmiş →'}</Link>
                <Link className={__si.s5x5BsS} href={isEn ? '/en/testimonials' : '/referanslar'}>{isEn ? 'Client results →' : 'Müşteri sonuçları →'}</Link>
              </div>
            </div>
          </div>

          {/* İlgili Rehberler */}
          <IlgiliRehberler sluglar={ilgiliRehberSluglari} isEn={isEn} stil={{ padding: '32px 0 0' }} />

          {/* İlgili Yazılar */}
          {ilgiliYazilar.length > 0 && (
            <div className={__si.seE5ZGZ}>
              <h3 className={__si.s5x9ax3}>
                {isEn ? 'Related Articles' : 'İlgili Yazılar'}
              </h3>
              <div className={__si.sFx2w6u} style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)' }}>
                {ilgiliYazilar.map((y) => {
                  const yKapak = getBlogKapak(y.slug, isEn)
                  return (
                  <Link className={__si.sxEHJvI} key={y.slug} href={isEn ? enYol(y.slug) : `/${y.slug}`}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.06)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
                    {yKapak && (
                      <div className={__si.sFSFSad} style={{ position: 'relative' }}>
                        <Image src={yKapak} alt={isEn ? y.en.baslik : y.tr.baslik} fill sizes="(max-width: 768px) 100vw, 320px" style={{ objectFit: 'cover' }} />
                      </div>
                    )}
                    <div className={__si.s7ckxfZ}>
                      <div className={__si.szWcztx}>{y.sure} {isEn ? 'min read' : 'dk okuma'}</div>
                      <div className={__si.sWr5Lpb}>{isEn ? y.en.baslik : y.tr.baslik}</div>
                      <span className={__si.sSJyDG6}>{isEn ? 'Read →' : 'Oku →'}</span>
                    </div>
                  </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
export const getStaticPaths = blogStaticPaths

// TR ve EN sayfaları ayrı props üretir; her sayfaya yalnızca kendi dilinin
// metni gider. EN sayfası: pages/en/blog/[slug].js
export const getStaticProps = blogStaticProps('tr')
