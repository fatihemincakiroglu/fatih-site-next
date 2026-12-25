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
      <nav ref={navRef} className="site-nav" style={{ position:'fixed', top:0, left:0, right:0, zIndex:1000, background:'var(--bg2)', height:'var(--nav-h)', display:'flex', alignItems:'center', padding:'0 24px', borderBottom:'1px solid #ede8e0', boxShadow:'0 1px 8px rgba(0,0,0,0.04)', boxSizing:'border-box', maxWidth:'100vw' }}>
        <div style={{ maxWidth:'var(--max-w)', margin:'0 auto', width:'100%', display:'flex', alignItems:'center', minWidth:0 }}>
          <Link href={u.home} className="nav-logo" onClick={() => { setAcik(null); setMobil(false) }} style={{ display:'flex', alignItems:'center', marginRight:'28px', flexShrink:0, minWidth:0 }}>
            <Image src="/logo.png" alt="Fatih Emin Çakıroğlu" width={129} height={32} priority style={{ height: '32px', width: 'auto' }} />
          </Link>

          <div className="desktop-nav" style={{ display:'flex', alignItems:'center', gap:'2px', flex:1, minWidth:0 }}>
            {MENU.map(item => (
              <div key={item.label} style={{ position:'relative' }}>
                {item.altlar.length > 0 ? (
                  <button onClick={() => setAcik(acik===item.label?null:item.label)} style={{ padding:'7px 12px', borderRadius:'8px', border:'none', background:acik===item.label?'#f5f5f5':'transparent', color:acik===item.label?'#111':'#555', cursor:'pointer', fontSize:'14px', fontFamily:'var(--font-body)', display:'flex', alignItems:'center', gap:'4px', fontWeight:500 }}>
                    {item.label} <span style={{ fontSize:'10px', transform:acik===item.label?'rotate(180deg)':'none', display:'inline-block', transition:'transform 0.2s' }}>▾</span>
                  </button>
                ) : (
                  <Link href={item.url} onClick={() => setAcik(null)} style={{ padding:'7px 12px', borderRadius:'8px', color:'#555', fontSize:'14px', fontFamily:'var(--font-body)', display:'inline-block', fontWeight:500 }}>{item.label}</Link>
                )}
                {item.altlar.length > 0 && acik===item.label && (
                  <div style={{ position:'absolute', top:'calc(100% + 8px)', left:0, background:'#fff', borderRadius:'12px', minWidth:'240px', border:'1px solid #ede8e0', boxShadow:'0 12px 40px rgba(0,0,0,0.1)', overflow:'hidden', overflowY:'auto', maxHeight:'calc(100vh - var(--nav-h) - 24px)', zIndex:100 }}>
                    <Link href={item.url} onClick={() => setAcik(null)} style={{ display:'block', padding:'12px 16px', fontSize:'11px', color:'#bbb', borderBottom:'1px solid #f0f0f0', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase' }}>
                      {isEn ? `All ${item.label}` : `Tüm ${item.label}`} →
                    </Link>
                    {item.altlar.map(alt => alt.grup ? (
                      <div key={`g-${alt.grup}`} role="presentation" style={{ padding:'12px 16px 4px', fontSize:'10.5px', color:'#b0a89c', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase', borderTop:'1px solid #f3f0eb' }}>{alt.grup}</div>
                    ) : (
                      <Link key={alt.label} href={alt.url} onClick={() => setAcik(null)}
                        style={{ display:'flex', alignItems:'flex-start', gap:'10px', padding:'12px 16px' }}
                        onMouseEnter={e => e.currentTarget.style.background='#faf9f7'}
                        onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                        <span style={{ fontSize:'16px', flexShrink:0 }}>{alt.ikon}</span>
                        <div>
                          <div style={{ fontSize:'14px', fontWeight:600, color:'#111', marginBottom:'2px' }}>{alt.label}</div>
                          <div style={{ fontSize:'12px', color:'#aaa' }}>{alt.alt}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="desktop-nav" style={{ display:'flex', alignItems:'center', gap:'6px', flexShrink:0 }}>
            {/* Search */}
            <button onClick={onSearchOpen} title="⌘K" style={{ padding:'7px 10px', borderRadius:'8px', border:'1px solid #eee', background:'transparent', cursor:'pointer', fontSize:'13px', color:'#aaa', fontFamily:'var(--font-body)', display:'flex', alignItems:'center', gap:'6px' }}>
              🔍 <span style={{ fontSize:'11px', opacity:0.6 }}>⌘K</span>
            </button>
            <button onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(trPath) }} style={{ padding:'5px 10px', borderRadius:'6px', fontSize:'12px', fontWeight:700, background:!isEn?'var(--orange)':'transparent', color:!isEn?'#fff':'#aaa', border:!isEn?'none':'1px solid #eee', fontFamily:'var(--font-body)', cursor:'pointer' }}>TR</button>
            <button onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(enPath) }} style={{ padding:'5px 10px', borderRadius:'6px', fontSize:'12px', fontWeight:700, background:isEn?'var(--orange)':'transparent', color:isEn?'#fff':'#aaa', border:isEn?'none':'1px solid #eee', fontFamily:'var(--font-body)', marginRight:'4px', cursor:'pointer' }}>EN</button>
            <Link href={u.iletisim} onClick={() => setAcik(null)} style={{ padding:'9px 20px', borderRadius:'8px', background:'var(--orange)', color:'#fff', fontSize:'14px', fontWeight:600, fontFamily:'var(--font-body)' }}>
              {isEn ? 'Contact' : 'İletişim'}
            </Link>
          </div>

          <div className="mobile-nav" style={{ display:'none', alignItems:'center', gap:'6px', marginLeft:'auto', flexShrink:0, minWidth:0 }}>
            <button onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(trPath); setMobil(false) }} style={{ padding:'4px 8px', borderRadius:'5px', fontSize:'11px', fontWeight:700, background:!isEn?'var(--orange)':'#f0f0f0', color:!isEn?'#fff':'#555', border:'none', cursor:'pointer', fontFamily:'var(--font-body)' }}>TR</button>
            <button onClick={() => { sessionStorage.setItem('scrollY', window.scrollY); router.push(enPath); setMobil(false) }} style={{ padding:'4px 8px', borderRadius:'5px', fontSize:'11px', fontWeight:700, background:isEn?'var(--orange)':'#f0f0f0', color:isEn?'#fff':'#555', border:'none', cursor:'pointer', fontFamily:'var(--font-body)' }}>EN</button>
            <button onClick={onSearchOpen} style={{ width:'36px', height:'36px', borderRadius:'8px', border:'1px solid #eee', background:'transparent', cursor:'pointer', fontSize:'15px', display:'flex', alignItems:'center', justifyContent:'center' }}>🔍</button>
            <Link href={u.iletisim} className="nav-cta" onClick={() => setMobil(false)} style={{ padding:'7px 14px', borderRadius:'8px', background:'var(--orange)', color:'#fff', fontSize:'13px', fontWeight:600, whiteSpace:'nowrap' }}>{isEn?'Contact':'İletişim'}</Link>
            <button onClick={() => setMobil(!mobil)} style={{ background:'none', border:'none', cursor:'pointer', padding:'6px', display:'flex', flexDirection:'column', gap:'5px' }}>
              <span style={{ display:'block', width:'22px', height:'2px', background:'#333', borderRadius:'2px', transition:'all 0.2s', transform:mobil?'rotate(45deg) translate(5px, 5px)':'none' }} />
              <span style={{ display:'block', width:'22px', height:'2px', background:'#333', borderRadius:'2px', transition:'all 0.2s', opacity:mobil?0:1 }} />
              <span style={{ display:'block', width:'22px', height:'2px', background:'#333', borderRadius:'2px', transition:'all 0.2s', transform:mobil?'rotate(-45deg) translate(5px, -5px)':'none' }} />
            </button>
          </div>
        </div>
      </nav>

      {mobil && (
        <div style={{ position:'fixed', top:'var(--nav-h)', left:0, right:0, bottom:0, background:'#fff', zIndex:999, overflowY:'auto', padding:'16px 20px 40px', borderTop:'1px solid #ede8e0' }}>
          {MENU.map(item => (
            <div key={item.label}>
              {item.altlar.length > 0 ? (
                <>
                  <button onClick={() => setMobilAcik(mobilAcik===item.label?null:item.label)} style={{ width:'100%', background:'none', border:'none', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 0', color:'#111', fontSize:'16px', fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)', borderBottom:'1px solid #f0f0f0' }}>
                    {item.label} <span style={{ transition:'transform 0.2s', transform:mobilAcik===item.label?'rotate(180deg)':'none', color:'#aaa' }}>▾</span>
                  </button>
                  {mobilAcik===item.label && (
                    <div style={{ paddingLeft:'12px', paddingBottom:'8px' }}>
                      <Link href={item.url} onClick={() => setMobil(false)} style={{ display:'block', padding:'10px 0', color:'var(--orange)', fontSize:'13px', fontWeight:700, borderBottom:'1px solid #f0f0f0' }}>
                        {isEn ? `All ${item.label}` : `Tüm ${item.label}`} →
                      </Link>
                      {item.altlar.map(alt => alt.grup ? (
                        <div key={`g-${alt.grup}`} role="presentation" style={{ padding:'12px 0 2px', fontSize:'10.5px', color:'#b0a89c', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase' }}>{alt.grup}</div>
                      ) : (
                        <Link key={alt.label} href={alt.url} onClick={() => setMobil(false)} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'10px 0', borderBottom:'1px solid #faf9f7' }}>
                          <span style={{ fontSize:'18px' }}>{alt.ikon}</span>
                          <span style={{ fontSize:'14px', color:'#444' }}>{alt.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link href={item.url} onClick={() => setMobil(false)} style={{ display:'block', padding:'14px 0', color:'#111', fontSize:'16px', fontWeight:600, borderBottom:'1px solid #f0f0f0' }}>{item.label}</Link>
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
