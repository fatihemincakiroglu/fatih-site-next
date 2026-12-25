import __si from '../styles/si/components/Navbar.module.css'
import { enYol, trSlug } from '../lib/en-sluglar'
import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { YAYINDAKI_BLOG_SLUGS, YAYINDAKI_REHBER_SLUGS } from '../lib/content-index'
import { duzYol } from '../lib/urls'

const URLS_TR = { home:'/', hizmetler:'/hizmetler', seo:'/seo-uzmani', icerik:'/icerik', performans:'/performans', geo:'/geo-uzmani', backlink:'/backlink', hakkimda:'/hakkimda', referanslar:'/referanslar', vakalar:'/vakalar', kaynaklar:'/kaynaklar', seoRehberi:'/seo-rehberi', geoRehberi:'/geo-rehberi', aiSozluk:'/ai-sozluk', sss:'/sss', araclar:'/araclar', rehber:'/rehber', blog:'/blog', iletisim:'/iletisim', randevu:'/randevu', fiyat:'/fiyatlandirma', sektorler:'/sektorler', schemaArac:'/schema-olusturucu', yonlendirmeArac:'/yonlendirme-olusturucu', robotsArac:'/robots-txt-test', hreflangArac:'/hreflang-olusturucu', serpArac:'/serp-onizleme', utmArac:'/utm-olusturucu', ogArac:'/og-onizleme', roiArac:'/seo-roi-hesaplayici', yzKontrolArac:'/yonlendirme-zinciri-kontrol', gruplamaArac:'/anahtar-kelime-gruplama', sitemapArac:'/site-haritasi-olusturucu', metaArac:'/meta-etiket-olusturucu', indeksArac:'/indekslenebilirlik-kontrolu', schemaDogrulaArac:'/schema-dogrulayici', guncellemeler:'/google-guncellemeleri' }
const URLS_EN = { home:'/en', hizmetler:'/en/services', seo:'/en/seo-consulting', icerik:'/en/content-strategy', performans:'/en/performance-growth', geo:'/en/geo-consulting', backlink:'/en/backlink-digital-pr', hakkimda:'/en/about', referanslar:'/en/testimonials', vakalar:'/en/case-studies', kaynaklar:'/en/resources', seoRehberi:'/en/seo-guide', geoRehberi:'/en/geo-guide', aiSozluk:'/en/ai-glossary', sss:'/en/faq', araclar:'/en/tools', rehber:'/en/guides', blog:'/en/blog', iletisim:'/en/contact', randevu:'/en/book-a-call', fiyat:'/en/pricing', sektorler:'/en/industries', schemaArac:'/en/schema-generator', yonlendirmeArac:'/en/redirect-generator', robotsArac:'/en/robots-txt-tester', hreflangArac:'/en/hreflang-generator', serpArac:'/en/serp-preview', utmArac:'/en/utm-builder', ogArac:'/en/og-preview', roiArac:'/en/seo-roi-calculator', yzKontrolArac:'/en/redirect-checker', gruplamaArac:'/en/keyword-clustering', sitemapArac:'/en/sitemap-generator', metaArac:'/en/meta-tag-generator', indeksArac:'/en/indexability-checker', schemaDogrulaArac:'/en/schema-validator', guncellemeler:'/en/google-updates' }

// TR path -> EN path mapping
const TR_TO_EN = {
  '/':'/en', '/seo-uzmani':'/en/seo-consulting', '/geo-uzmani':'/en/geo-consulting',
  '/icerik':'/en/content-strategy', '/backlink':'/en/backlink-digital-pr',
  '/performans':'/en/performance-growth', '/hakkimda':'/en/about',
  '/referanslar':'/en/testimonials', '/vakalar':'/en/case-studies',
  '/blog':'/en/blog', '/rehber':'/en/guides', '/araclar':'/en/tools',
  '/sss':'/en/faq', '/fiyatlandirma':'/en/pricing', '/iletisim':'/en/contact',
  '/randevu':'/en/book-a-call', '/hizmetler':'/en/services',
  '/kaynaklar':'/en/resources', '/seo-rehberi':'/en/seo-guide',
  '/geo-rehberi':'/en/geo-guide', '/ai-sozluk':'/en/ai-glossary',
  '/sektorler':'/en/industries',
  '/schema-olusturucu':'/en/schema-generator',
  '/yonlendirme-olusturucu':'/en/redirect-generator',
  '/robots-txt-test':'/en/robots-txt-tester',
  '/hreflang-olusturucu':'/en/hreflang-generator',
  '/serp-onizleme':'/en/serp-preview',
  '/utm-olusturucu':'/en/utm-builder',
  '/og-onizleme':'/en/og-preview',
  '/seo-roi-hesaplayici':'/en/seo-roi-calculator',
  '/yonlendirme-zinciri-kontrol':'/en/redirect-checker',
  '/anahtar-kelime-gruplama':'/en/keyword-clustering',
  '/site-haritasi-olusturucu':'/en/sitemap-generator',
  '/meta-etiket-olusturucu':'/en/meta-tag-generator',
  '/indekslenebilirlik-kontrolu':'/en/indexability-checker',
  '/schema-dogrulayici':'/en/schema-validator',
  '/google-guncellemeleri':'/en/google-updates',
  '/klinik-seo':'/en/healthcare-seo',
  '/avukat-seo':'/en/law-firm-seo',
  '/e-ticaret-seo-danismanligi':'/en/ecommerce-seo-consulting',
  '/otel-turizm-seo':'/en/hotel-tourism-seo',
  '/b2b-uretici-seo':'/en/b2b-manufacturer-seo',
}
const EN_TO_TR = Object.fromEntries(Object.entries(TR_TO_EN).map(([k,v])=>[v,k]))

// Blog yazıları ve rehberler düz adreste: TR /<slug>, EN /en/<slug> (aynı slug)
const ICERIK_SLUGLARI = new Set([...YAYINDAKI_BLOG_SLUGS, ...YAYINDAKI_REHBER_SLUGS])

// Resolve the equivalent path in the other language for the CURRENT real URL
// (asPath includes the actual slug, unlike router.pathname which stays as "/blog/[slug]")
function resolveAltPath(asPath, isEn) {
  const cleanPath = asPath.split('?')[0].split('#')[0]

  // Blog yazısı / rehber: aynı slug, yalnızca /en öneki değişir
  const m = cleanPath.match(/^(\/en)?\/([a-z0-9-]+)$/)
  const s = m && (m[1] ? trSlug(m[2]) : m[2])
  if (m && ICERIK_SLUGLARI.has(s)) return isEn ? `/${s}` : enYol(s)

  // Static routes: use the pathname-based map
  if (isEn) return EN_TO_TR[cleanPath] || '/'
  return TR_TO_EN[cleanPath] || '/en'
}

// Alt menüde { grup:'...' } öğesi küçük bir grup etiketi olarak çizilir (Araçlar menüsü, /araclar sayfasındaki gruplarla aynı)
const getMenu = (isEn, u) => isEn ? [
  { label:'Services', url:u.hizmetler, altlar:[
    { label:'SEO Specialist', url:u.seo, ikon:'🔍', alt:'Technical SEO & content optimization' },
    { label:'GEO Specialist', url:u.geo, ikon:'🤖', alt:'AI search visibility' },
    { label:'Content Strategy', url:u.icerik, ikon:'✍️', alt:'Content strategy' },
    { label:'Performance', url:u.performans, ikon:'📈', alt:'Traffic & conversion optimization' },
    { label:'Backlink', url:u.backlink, ikon:'🔗', alt:'Editorial links & digital PR' },
    { label:'Industries', url:u.sektorler, ikon:'🏢', alt:'Clinics, law, e-commerce, tourism, B2B' },
  ]},
  { label:'About', url:u.hakkimda, altlar:[
    { label:'Testimonials', url:u.referanslar, ikon:'⭐', alt:'Client testimonials' },
    { label:'Case Studies', url:u.vakalar, ikon:'📊', alt:'Case studies' },
  ]},
  { label:'Resources', url:u.kaynaklar, altlar:[
    { label:'SEO Guide', url:u.seoRehberi, ikon:'📖', alt:'SEO guides' },
    { label:'GEO Guide', url:u.geoRehberi, ikon:'🤖', alt:'GEO guide' },
    { label:'AI Glossary', url:u.aiSozluk, ikon:'📚', alt:'AI terms' },
    { label:'FAQ', url:u.sss, ikon:'❓', alt:'FAQ' },
    { label:'Google Updates', url:u.guncellemeler, ikon:'📅', alt:'Algorithm updates log' },
  ]},
  { label:'Tools', url:u.araclar, altlar:[
    { label:'All tools', url:u.araclar, ikon:'🧰', alt:'Free SEO tools' },
    { grup:'Technical SEO' },
    { label:'robots.txt Tester', url:u.robotsArac, ikon:'🤖', alt:'Bot access test' },
    { label:'Redirect Generator', url:u.yonlendirmeArac, ikon:'🔀', alt:'301 rules' },
    { label:'Redirect Checker', url:u.yzKontrolArac, ikon:'⛓️', alt:'Chains & status codes' },
    { label:'Indexability Checker', url:u.indeksArac, ikon:'🔎', alt:'noindex, canonical, robots.txt' },
    { label:'hreflang Generator', url:u.hreflangArac, ikon:'🌐', alt:'Multilingual sites' },
    { label:'Sitemap Generator', url:u.sitemapArac, ikon:'🗺️', alt:'XML sitemap & hreflang' },
    { grup:'Structured data and meta' },
    { label:'Schema Generator', url:u.schemaArac, ikon:'{ }', alt:'JSON-LD code' },
    { label:'Schema Validator', url:u.schemaDogrulaArac, ikon:'✅', alt:'JSON-LD error check' },
    { label:'Meta Tag Generator', url:u.metaArac, ikon:'🧾', alt:'Title, description, og tags' },
    { label:'SERP Preview', url:u.serpArac, ikon:'🔍', alt:'Title & description' },
    { label:'Open Graph Preview', url:u.ogArac, ikon:'🖼️', alt:'Social share preview' },
    { grup:'Content and keywords' },
    { label:'Keyword Clustering', url:u.gruplamaArac, ikon:'🗂️', alt:'Group keywords by topic' },
    { grup:'Measurement' },
    { label:'UTM Link Builder', url:u.utmArac, ikon:'🏷️', alt:'Campaign links' },
    { label:'SEO ROI Calculator', url:u.roiArac, ikon:'📈', alt:'Return on SEO' },
  ]},
  { label:'Guides', url:u.rehber, altlar:[] },
  { label:'Blog', url:u.blog, altlar:[] },
] : [
  { label:'Hizmetler', url:u.hizmetler, altlar:[
    { label:'SEO Uzmanı', url:u.seo, ikon:'🔍', alt:'Teknik SEO ve içerik optimizasyonu' },
    { label:'GEO Uzmanı', url:u.geo, ikon:'🤖', alt:'AI arama görünürlüğü' },
    { label:'İçerik', url:u.icerik, ikon:'✍️', alt:'İçerik stratejisi' },
    { label:'Performans', url:u.performans, ikon:'📈', alt:'Trafik ve dönüşüm optimizasyonu' },
    { label:'Backlink', url:u.backlink, ikon:'🔗', alt:'Editoryal link ve dijital PR' },
    { label:'Sektörler', url:u.sektorler, ikon:'🏢', alt:'Klinik, hukuk, e-ticaret, turizm, B2B' },
  ]},
  { label:'Hakkımda', url:u.hakkimda, altlar:[
    { label:'Referanslar', url:u.referanslar, ikon:'⭐', alt:'Müşteri yorumları' },
    { label:'Vakalar', url:u.vakalar, ikon:'📊', alt:'Vaka çalışmaları' },
  ]},
  { label:'Kaynaklar', url:u.kaynaklar, altlar:[
    { label:'SEO Rehberi', url:u.seoRehberi, ikon:'📖', alt:'SEO rehberleri' },
    { label:'GEO Rehberi', url:u.geoRehberi, ikon:'🤖', alt:'GEO rehberi' },
    { label:'AI Sözlük', url:u.aiSozluk, ikon:'📚', alt:'AI terimleri' },
    { label:'SSS', url:u.sss, ikon:'❓', alt:'Sık sorulan sorular' },
    { label:'Google Güncellemeleri', url:u.guncellemeler, ikon:'📅', alt:'Algoritma güncellemeleri günlüğü' },
  ]},
  { label:'Araçlar', url:u.araclar, altlar:[
    { label:'Tüm araçlar', url:u.araclar, ikon:'🧰', alt:'Ücretsiz SEO araçları' },
    { grup:'Teknik SEO' },
    { label:'robots.txt Test Aracı', url:u.robotsArac, ikon:'🤖', alt:'Bot erişim testi' },
    { label:'301 Yönlendirme', url:u.yonlendirmeArac, ikon:'🔀', alt:'Yönlendirme kuralları' },
    { label:'Yönlendirme Kontrolü', url:u.yzKontrolArac, ikon:'⛓️', alt:'Zincir ve durum kodu' },
    { label:'İndekslenebilirlik Kontrolü', url:u.indeksArac, ikon:'🔎', alt:'noindex, canonical, robots.txt' },
    { label:'hreflang Oluşturucu', url:u.hreflangArac, ikon:'🌐', alt:'Çok dilli site' },
    { label:'Site Haritası Oluşturucu', url:u.sitemapArac, ikon:'🗺️', alt:'XML site haritası ve hreflang' },
    { grup:'Yapısal veri ve meta' },
    { label:'Schema Oluşturucu', url:u.schemaArac, ikon:'{ }', alt:'JSON-LD kodu' },
    { label:'Schema Doğrulayıcı', url:u.schemaDogrulaArac, ikon:'✅', alt:'JSON-LD hata kontrolü' },
    { label:'Meta Etiket Oluşturucu', url:u.metaArac, ikon:'🧾', alt:'Title, açıklama, og etiketleri' },
    { label:'SERP Önizleme', url:u.serpArac, ikon:'🔍', alt:'Başlık ve açıklama' },
    { label:'Open Graph Önizleme', url:u.ogArac, ikon:'🖼️', alt:'Paylaşım önizlemesi' },
    { grup:'İçerik ve anahtar kelime' },
    { label:'Anahtar Kelime Gruplama', url:u.gruplamaArac, ikon:'🗂️', alt:'Kelimeleri konuya göre grupla' },
    { grup:'Ölçüm' },
    { label:'UTM Link Oluşturucu', url:u.utmArac, ikon:'🏷️', alt:'Kampanya linkleri' },
    { label:'SEO ROI Hesaplayıcı', url:u.roiArac, ikon:'📈', alt:'SEO getirisi' },
  ]},
  { label:'Rehber', url:u.rehber, altlar:[] },
  { label:'Blog', url:u.blog, altlar:[] },
]

export default function Navbar({ onSearchOpen }) {
  const router = useRouter()
  const isEn = router.pathname.startsWith('/en')
  const u = isEn ? URLS_EN : URLS_TR
  const MENU = getMenu(isEn, u)
  const [acik, setAcik] = useState(null)
  const [mobil, setMobil] = useState(false)
  const [mobilAcik, setMobilAcik] = useState(null)
  const navRef = useRef(null)

  const currentPath = router.pathname
  // Derleme anında asPath iç yol (/blog/x) olabilir; düz biçime çevir ki sunucu ve tarayıcı aynı linki üretsin
  const gercekYol = duzYol(router.asPath)
  const enPath = isEn ? gercekYol : resolveAltPath(gercekYol, false)
  const trPath = isEn ? resolveAltPath(gercekYol, true) : gercekYol

  useEffect(() => {
    const h = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setAcik(null) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  useEffect(() => {
    const r = () => { if (window.innerWidth > 768) setMobil(false) }
    window.addEventListener('resize', r)
    return () => window.removeEventListener('resize', r)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobil ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobil])

  return (
    <>
      <nav ref={navRef} className={`site-nav ${__si.sb2kno0}`} style={{ position:'fixed', top:0 }}>
        <div className={__si.s8qSbfE}>
          <Link href={u.home} className={`nav-logo ${__si.sx98PtQ}`} onClick={() => { setAcik(null); setMobil(false) }}>
            <Image src="/logo.png" alt="Fatih Emin Çakıroğlu" width={129} height={32} priority style={{ height: '32px', width: 'auto' }} />
          </Link>

          <div className={`desktop-nav ${__si.syakwhO}`}>
            {MENU.map(item => (
              <div key={item.label} style={{ position:'relative' }}>
                {item.altlar.length > 0 ? (
                  <button className={__si.sxexywZ} onClick={() => setAcik(acik===item.label?null:item.label)} style={{ background:acik===item.label?'#f5f5f5':'transparent', color:acik===item.label?'#111':'#555' }}>
                    {item.label} <span className={__si.shcjP94} style={{ transform:acik===item.label?'rotate(180deg)':'none' }}>▾</span>
                  </button>
                ) : (
                  <Link className={__si.so5XCjw} href={item.url} onClick={() => setAcik(null)}>{item.label}</Link>
                )}
                {item.altlar.length > 0 && acik===item.label && (
                  <div className={__si.sVCdQ5U} style={{ position:'absolute', top:'calc(100% + 8px)' }}>
                    <Link className={__si.sG14ovx} href={item.url} onClick={() => setAcik(null)}>
                      {isEn ? `All ${item.label}` : `Tüm ${item.label}`} →
                    </Link>
                    {item.altlar.map(alt => alt.grup ? (
                      <div className={__si.sMeoTbW} key={`g-${alt.grup}`} role="presentation">{alt.grup}</div>
                    ) : (
                      <Link className={__si.sgoioue} key={alt.label} href={alt.url} onClick={() => setAcik(null)}
                        onMouseEnter={e => e.currentTarget.style.background='#faf9f7'}
                        onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                        <span className={__si.s96m5pB}>{alt.ikon}</span>
                        <div>
                          <div className={__si.sV7Fil3}>{alt.label}</div>
                          <div className={__si.svMI5sx}>{alt.alt}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className={`desktop-nav ${__si.sa2vdkg}`}>
            {/* Search */}
            <button className={__si.sSoWt8D} onClick={onSearchOpen} title="⌘K">
              🔍 <span className={__si.sYxh5HB}>⌘K</span>
            </button>
            <button className={__si.sS9Gl6r} onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(trPath) }} style={{ borderRadius:'6px', background:!isEn?'var(--orange)':'transparent', color:!isEn?'#fff':'#6b6b6b', border:!isEn?'none':'1px solid #eee' }}>TR</button>
            <button className={__si.syojime} onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(enPath) }} style={{ borderRadius:'6px', background:isEn?'var(--orange)':'transparent', color:isEn?'#fff':'#6b6b6b', border:isEn?'none':'1px solid #eee' }}>EN</button>
            <Link className={__si.sXc1Jgz} href={u.iletisim} onClick={() => setAcik(null)}>
              {isEn ? 'Contact' : 'İletişim'}
            </Link>
          </div>

          <div className={`mobile-nav ${__si.szD2DqY}`}>
            <button className={__si.szgWHSu} onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(trPath); setMobil(false) }} style={{ background:!isEn?'var(--orange)':'#f0f0f0', color:!isEn?'#fff':'#555' }}>TR</button>
            <button className={__si.szgWHSu} onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(enPath); setMobil(false) }} style={{ background:isEn?'var(--orange)':'#f0f0f0', color:isEn?'#fff':'#555' }}>EN</button>
            <button className={__si.spWsO1O} onClick={onSearchOpen} aria-label={isEn ? 'Search' : 'Ara'}>🔍</button>
            <Link href={u.iletisim} className={`nav-cta ${__si.sblJydS}`} onClick={() => setMobil(false)}>{isEn?'Contact':'İletişim'}</Link>
            <button className={__si.sjlzn5R} onClick={() => setMobil(!mobil)} aria-label={mobil ? (isEn ? 'Close menu' : 'Menüyü kapat') : (isEn ? 'Open menu' : 'Menüyü aç')} aria-expanded={mobil}>
              <span className={__si.s5nFIuH} style={{ transform:mobil?'rotate(45deg) translate(5px, 5px)':'none' }} />
              <span className={__si.s5nFIuH} style={{ opacity:mobil?0:1 }} />
              <span className={__si.s5nFIuH} style={{ transform:mobil?'rotate(-45deg) translate(5px, -5px)':'none' }} />
            </button>
          </div>
        </div>
      </nav>

      {mobil && (
        <div className={__si.s7RYOlt} style={{ position:'fixed', top:'var(--nav-h)' }}>
          {MENU.map(item => (
            <div key={item.label}>
              {item.altlar.length > 0 ? (
                <>
                  <button className={__si.s2NNKVG} onClick={() => setMobilAcik(mobilAcik===item.label?null:item.label)}>
                    {item.label} <span className={__si.seAWIrG} style={{ transform:mobilAcik===item.label?'rotate(180deg)':'none' }}>▾</span>
                  </button>
                  {mobilAcik===item.label && (
                    <div className={__si.sUWIxKd}>
                      <Link className={__si.sBzfJPm} href={item.url} onClick={() => setMobil(false)}>
                        {isEn ? `All ${item.label}` : `Tüm ${item.label}`} →
                      </Link>
                      {item.altlar.map(alt => alt.grup ? (
                        <div className={__si.sNc9UeO} key={`g-${alt.grup}`} role="presentation">{alt.grup}</div>
                      ) : (
                        <Link className={__si.seCBLw0} key={alt.label} href={alt.url} onClick={() => setMobil(false)}>
                          <span className={__si.s69LHMD}>{alt.ikon}</span>
                          <span className={__si.sYrbnIB}>{alt.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link className={__si.sOwVuBu} href={item.url} onClick={() => setMobil(false)}>{item.label}</Link>
              )}
            </div>
          ))}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }

          /* Mobilde logo(129px) + TR + EN + arama + İletişim + hamburger
             toplamı ~447px yer istiyordu; en geniş telefon bile 414px.
             Sağdaki grup bu yüzden ekran dışına taşıp kesiliyordu.
             Boşluklar daraltılıp logo küçültülerek 320px'e kadar sığıyor. */
          .site-nav { padding: 0 12px !important; }
          .mobile-nav { gap: 4px !important; }
          .nav-logo { margin-right: 8px !important; }
          .nav-logo img { height: 26px !important; }
          .nav-cta {
            padding: 7px 10px !important;
            font-size: 12px !important;
          }
        }

        /* Çok dar cihazlarda (≤360px) İletişim butonu gizlenir;
           iletişim bağlantısı hamburger menüsünden erişilebilir durumda. */
        @media (max-width: 360px) {
          .mobile-nav .nav-cta { display: none !important; }
        }
      ` }} />
    </>
  )
}
