import __si from '../styles/si/pages/_app.module.css'
import '../styles/globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ExitIntentPopup from '../components/ExitIntentPopup'
import { useRouter } from 'next/router'
import { useState, useEffect, createContext, useContext } from 'react'
import Head from 'next/head'
import Script from 'next/script'
import { Inter, Playfair_Display } from 'next/font/google'
import { getAlternates } from '../lib/urls'

// ── Fontlar ─────────────────────────────────────────────
// Google Fonts artık <link> ile değil next/font ile yükleniyor.
// Fark: fontlar build sırasında indirilip kendi domainimizden servis
// ediliyor. Böylece fonts.googleapis.com'a render-blocking bir istek
// gitmiyor (LCP kazancı) ve boyutlar önceden bilindiği için yazı tipi
// değişiminden kaynaklanan layout kayması (CLS) ortadan kalkıyor.
// Değişken isimleri styles/globals.css içindekilerle aynı tutuldu,
// bu sayede 300+ inline fontFamily kullanımına dokunmaya gerek kalmadı.
// display 'optional': yazı tipi ilk çizimden sonra değişmez → yazı tipi kaynaklı layout kayması (CLS) olmaz.
// Font önceden yüklendiği (preload) için çoğu ziyarette ilk çizimde hazır olur; değilse o sayfada
// sistem fontu kalır, sonraki sayfalarda önbellekten gelir. Inter değişken font: tek dosya, tüm kalınlıklar.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'optional',
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'optional',
  fallback: ['Georgia', 'serif'],
})

export const SITE_URL = 'https://fatihemincakiroglu.com'

export const LocaleContext = createContext('tr')
export function useLocale() { return useContext(LocaleContext) }

// ── GLOBAL SEARCH ──────────────────────────────────────────
const SEARCH_INDEX = [
  { title: 'SEO Danışmanlığı', title_en: 'SEO Consulting', href: '/seo-uzmani', href_en: '/en/seo-consulting', cat: 'Hizmet' },
  { title: 'GEO Danışmanlığı', title_en: 'GEO Consulting', href: '/geo-uzmani', href_en: '/en/geo-consulting', cat: 'Hizmet' },
  { title: 'İçerik Stratejisi', title_en: 'Content Strategy', href: '/icerik', href_en: '/en/content-strategy', cat: 'Hizmet' },
  { title: 'Backlink & Dijital PR', title_en: 'Backlink & Digital PR', href: '/backlink', href_en: '/en/backlink-digital-pr', cat: 'Hizmet' },
  { title: 'Performans & Growth', title_en: 'Performance & Growth', href: '/performans', href_en: '/en/performance-growth', cat: 'Hizmet' },
  { title: 'Hakkımda', title_en: 'About', href: '/hakkimda', href_en: '/en/about', cat: 'Sayfa' },
  { title: 'Referanslar', title_en: 'Testimonials', href: '/referanslar', href_en: '/en/testimonials', cat: 'Sayfa' },
  { title: 'Vaka Çalışmaları', title_en: 'Case Studies', href: '/vakalar', href_en: '/en/case-studies', cat: 'Sayfa' },
  { title: 'Fiyatlandırma', title_en: 'Pricing', href: '/fiyatlandirma', href_en: '/en/pricing', cat: 'Sayfa' },
  { title: 'İletişim', title_en: 'Contact', href: '/iletisim', href_en: '/en/contact', cat: 'Sayfa' },
  { title: 'Randevu', title_en: 'Book a Call', href: '/randevu', href_en: '/en/book-a-call', cat: 'Sayfa' },
  { title: 'Blog', title_en: 'Blog', href: '/blog', href_en: '/en/blog', cat: 'Kaynak' },
  { title: 'SEO Rehberi', title_en: 'SEO Guide', href: '/seo-rehberi', href_en: '/en/seo-guide', cat: 'Rehber' },
  { title: 'GEO Rehberi', title_en: 'GEO Guide', href: '/geo-rehberi', href_en: '/en/geo-guide', cat: 'Rehber' },
  { title: 'AI Sözlük', title_en: 'AI Glossary', href: '/ai-sozluk', href_en: '/en/ai-glossary', cat: 'Kaynak' },
  { title: 'Araçlar', title_en: 'Tools', href: '/araclar', href_en: '/en/tools', cat: 'Kaynak' },
  { title: 'Schema Oluşturucu', title_en: 'Schema Generator', href: '/schema-olusturucu', href_en: '/en/schema-generator', cat: 'Araç' },
  { title: '301 Yönlendirme Oluşturucu', title_en: 'Redirect Generator', href: '/yonlendirme-olusturucu', href_en: '/en/redirect-generator', cat: 'Araç' },
  { title: 'robots.txt Test Aracı', title_en: 'robots.txt Tester', href: '/robots-txt-test', href_en: '/en/robots-txt-tester', cat: 'Araç' },
  { title: 'hreflang Oluşturucu', title_en: 'hreflang Generator', href: '/hreflang-olusturucu', href_en: '/en/hreflang-generator', cat: 'Araç' },
  { title: 'SERP Önizleme', title_en: 'SERP Preview', href: '/serp-onizleme', href_en: '/en/serp-preview', cat: 'Araç' },
  { title: 'UTM Link Oluşturucu', title_en: 'UTM Link Builder', href: '/utm-olusturucu', href_en: '/en/utm-builder', cat: 'Araç' },
  { title: 'Open Graph Önizleme', title_en: 'Open Graph Preview', href: '/og-onizleme', href_en: '/en/og-preview', cat: 'Araç' },
  { title: 'SEO ROI Hesaplayıcı', title_en: 'SEO ROI Calculator', href: '/seo-roi-hesaplayici', href_en: '/en/seo-roi-calculator', cat: 'Araç' },
  { title: 'Yönlendirme Zinciri Kontrolü', title_en: 'Redirect Checker', href: '/yonlendirme-zinciri-kontrol', href_en: '/en/redirect-checker', cat: 'Araç' },
  { title: 'Anahtar Kelime Gruplama', title_en: 'Keyword Clustering', href: '/anahtar-kelime-gruplama', href_en: '/en/keyword-clustering', cat: 'Araç' },
  { title: 'XML Site Haritası Oluşturucu', title_en: 'XML Sitemap Generator', href: '/site-haritasi-olusturucu', href_en: '/en/sitemap-generator', cat: 'Araç' },
  { title: 'Meta Etiket Oluşturucu', title_en: 'Meta Tag Generator', href: '/meta-etiket-olusturucu', href_en: '/en/meta-tag-generator', cat: 'Araç' },
  { title: 'İndekslenebilirlik Kontrolü', title_en: 'Indexability Checker', href: '/indekslenebilirlik-kontrolu', href_en: '/en/indexability-checker', cat: 'Araç' },
  { title: 'Schema Doğrulayıcı', title_en: 'Schema Validator', href: '/schema-dogrulayici', href_en: '/en/schema-validator', cat: 'Araç' },
  { title: 'Ücretsiz Kontrol Listeleri (PDF)', title_en: 'Free Checklists (PDF)', href: '/kaynaklar#kontrol-listeleri', href_en: '/en/resources#kontrol-listeleri', cat: 'Kaynak' },
  { title: 'Google Güncellemeleri', title_en: 'Google Updates', href: '/google-guncellemeleri', href_en: '/en/google-updates', cat: 'Kaynak' },
  { title: 'Sektörel SEO', title_en: 'Industry SEO', href: '/sektorler', href_en: '/en/industries', cat: 'Hizmet' },
  { title: 'Klinikler İçin SEO', title_en: 'SEO for Clinics', href: '/klinik-seo', href_en: '/en/healthcare-seo', cat: 'Hizmet' },
  { title: 'Hukuk Büroları İçin Dijital Görünürlük', title_en: 'Digital Presence for Law Firms', href: '/avukat-seo', href_en: '/en/law-firm-seo', cat: 'Hizmet' },
  { title: 'E-ticaret SEO Danışmanlığı', title_en: 'E-commerce SEO Consulting', href: '/e-ticaret-seo-danismanligi', href_en: '/en/ecommerce-seo-consulting', cat: 'Hizmet' },
  { title: 'Otel ve Turizm SEO', title_en: 'Hotel and Tourism SEO', href: '/otel-turizm-seo', href_en: '/en/hotel-tourism-seo', cat: 'Hizmet' },
  { title: 'B2B Üretici SEO', title_en: 'B2B Manufacturer SEO', href: '/b2b-uretici-seo', href_en: '/en/b2b-manufacturer-seo', cat: 'Hizmet' },
  { title: 'SSS', title_en: 'FAQ', href: '/sss', href_en: '/en/faq', cat: 'Kaynak' },
  { title: 'Core Web Vitals Rehberi', title_en: 'Core Web Vitals Guide', href: '/core-web-vitals-2025', href_en: '/en/core-web-vitals-2025', cat: 'Blog' },
  { title: 'SEO Ajansı Nasıl Seçilir?', title_en: 'How to Choose an SEO Agency', href: '/seo-ajansi-nasil-secilir', href_en: '/en/how-to-choose-an-seo-agency', cat: 'Blog' },
  { title: 'GEO Ajansı Nasıl Seçilir?', title_en: 'How to Choose a GEO Agency', href: '/geo-ajansi-nasil-secilir', href_en: '/en/how-to-choose-a-geo-agency', cat: 'Blog' },
  { title: 'Teknik SEO Rehberi', title_en: 'Technical SEO Guide', href: '/teknik-seo', href_en: '/en/technical-seo-guide', cat: 'Rehber' },
  { title: 'İçerik Stratejisi Rehberi', title_en: 'Content Strategy Guide', href: '/icerik-stratejisi', href_en: '/en/content-strategy-guide', cat: 'Rehber' },
  { title: "Yerel SEO Rehberi", title_en: "Local SEO Guide", href: '/yerel-seo', href_en: '/en/local-seo-guide', cat: 'Rehber' },
  { title: "GEO Uygulama Rehberi", title_en: "GEO Implementation Guide", href: '/geo-uygulama', href_en: '/en/geo-implementation-guide', cat: 'Rehber' },
  { title: "Site Taşıma (Migrasyon) SEO Rehberi", title_en: "Site Migration SEO Guide", href: '/site-tasima-seo', href_en: '/en/site-migration-seo-guide', cat: 'Rehber' },
  { title: "E-ticaret SEO Rehberi", title_en: "E-commerce SEO Guide", href: '/e-ticaret-seo', href_en: '/en/ecommerce-seo-guide', cat: 'Rehber' },
  { title: "Backlink ve Dijital PR Rehberi", title_en: "Backlink and Digital PR Guide", href: '/backlink-dijital-pr', href_en: '/en/backlink-digital-pr-guide', cat: 'Rehber' },
  { title: "Anahtar Kelime Araştırması Rehberi", title_en: "Keyword Research Guide", href: '/anahtar-kelime-arastirmasi', href_en: '/en/keyword-research-guide', cat: 'Rehber' },
  { title: "Schema (Yapısal Veri) Rehberi", title_en: "Schema (Structured Data) Guide", href: '/schema-yapisal-veri', href_en: '/en/schema-structured-data-guide', cat: 'Rehber' },
  { title: "SEO Raporlama Rehberi", title_en: "SEO Reporting Guide", href: '/seo-raporlama', href_en: '/en/seo-reporting-guide', cat: 'Rehber' },
  { title: "Sağlık Sektörü SEO Rehberi", title_en: "Healthcare SEO Guide", href: '/saglik-seo', href_en: '/en/healthcare-seo-guide', cat: 'Rehber' },
]

function GlobalSearch({ isEn, onClose }) {
  const [q, setQ] = useState('')
  const [aktif, setAktif] = useState(0) // klavye ile seçili sonuç
  const router = useRouter()
  const results = q.length > 1
    ? SEARCH_INDEX.filter(item => {
        const title = isEn ? item.title_en : item.title
        return title.toLowerCase().includes(q.toLowerCase())
      }).slice(0, 8)
    : []

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const go = (item) => {
    router.push(isEn ? item.href_en : item.href)
    onClose()
  }

  // ↑ ↓ ile sonuçlar arasında gezin, Enter ile aç (alt bilgide yazdığı gibi)
  useEffect(() => { setAktif(0) }, [q])
  const onInputKey = (e) => {
    if (!results.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setAktif(i => (i + 1) % results.length) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAktif(i => (i - 1 + results.length) % results.length) }
    else if (e.key === 'Enter') { e.preventDefault(); go(results[aktif] || results[0]) }
  }

  return (
    <div className={__si.sGbN4Fh} role="dialog" aria-modal="true" aria-label={isEn ? 'Site search' : 'Site içi arama'} style={{ position: 'fixed' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={__si.sp2cN5L}>
        {/* Input */}
        <div className={__si.su4szCI}>
          <span className={__si.sAKXHfV}>🔍</span>
          <input className={__si.sbuRq0x} autoFocus type="text" value={q} onChange={e => setQ(e.target.value)} onKeyDown={onInputKey}
            role="combobox" aria-expanded={results.length > 0} aria-controls="arama-sonuclari" aria-autocomplete="list"
            aria-activedescendant={results.length ? `arama-sonuc-${aktif}` : undefined}
            aria-label={isEn ? 'Search the site' : 'Sitede ara'}
            placeholder={isEn ? 'Search pages, guides, blog...' : 'Sayfa, rehber, blog ara...'} />
          <button className={__si.sT2x5G3} onClick={onClose} aria-label={isEn ? 'Close search' : 'Aramayı kapat'}>✕</button>
        </div>
        {/* Results */}
        {results.length > 0 ? (
          <div className={__si.smMeMA4} id="arama-sonuclari" role="listbox">
            {results.map((item, i) => (
              <button className={__si.sGeGZGY} key={i} id={`arama-sonuc-${i}`} role="option" aria-selected={i === aktif} tabIndex={-1} onClick={() => go(item)}
                style={{ background: i === aktif ? 'var(--input-bg)' : 'none' }}
                onMouseEnter={() => setAktif(i)}>
                <span className={__si.sqj9KfW}>
                  {item.cat}
                </span>
                <span className={__si.shnoZKe}>
                  {isEn ? item.title_en : item.title}
                </span>
                <span className={__si.slYf9Ff}>→</span>
              </button>
            ))}
          </div>
        ) : q.length > 1 ? (
          <div className={__si.sQHgOLV}>
            {isEn ? 'No results found.' : 'Sonuç bulunamadı.'}
          </div>
        ) : (
          <div className={__si.sPSbVDJ}>
            <div className={__si.skmVcHt}>{isEn ? 'POPULAR' : 'POPÜLER'}</div>
            <div className={__si.sGSkCxa}>
              {['SEO', 'GEO', 'Core Web Vitals', 'Backlink', isEn ? 'Pricing' : 'Fiyatlandırma', 'Blog'].map(tag => (
                <button className={__si.suEp9qN} key={tag} onClick={() => setQ(tag)}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className={__si.sajCJJ2}>
          <span className={__si.sYvgQN2}>↑↓ {isEn ? 'navigate' : 'gezin'}</span>
          <span className={__si.sYvgQN2}>↵ {isEn ? 'open' : 'aç'}</span>
          <span className={__si.sYvgQN2}>Esc {isEn ? 'close' : 'kapat'}</span>
        </div>
      </div>
    </div>
  )
}

// ── COOKIE BANNER ──────────────────────────────────────────
// Kabul de ret de kaydedilir (cookie_accepted: '1' | '0'); banner bir daha çıkmaz.
// Banner açıkken <html data-cerez-banner="acik"> işaretlenir: mobilde yüzen
// butonlar (WhatsApp, telefon, yukarı) banner'ın üzerine binmesin diye gizlenir
// ve çıkış popup'ı açılmaz.
function CookieBanner({ isEn }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    let kayit = null
    try { kayit = localStorage.getItem('cookie_accepted') } catch {}
    if (kayit === null) setVisible(true)
  }, [])
  useEffect(() => {
    const kok = document.documentElement
    if (visible) kok.dataset.cerezBanner = 'acik'
    else delete kok.dataset.cerezBanner
  }, [visible])
  const karar = (deger) => {
    try { localStorage.setItem('cookie_accepted', deger) } catch {}
    setVisible(false)
    // Analytics yalnızca onaydan sonra yüklenir (bkz. AnalitikYukleyici)
    if (deger === '1') window.dispatchEvent(new Event('cerez-onay'))
  }
  const accept = () => karar('1')
  const decline = () => karar('0')
  if (!visible) return null
  return (
    <div className={__si.sMdcxqF} role="region" aria-label={isEn ? 'Cookie notice' : 'Çerez bildirimi'} style={{ position: 'fixed' }}>
      <p className={__si.sbS9n1x}>
        {isEn ? 'We use cookies to improve your experience. ' : 'Deneyiminizi geliştirmek için çerezler kullanıyoruz. '}
        <a className={__si.s4TW1EX} href={isEn ? '/en/privacy' : '/gizlilik'}>{isEn ? 'Privacy Policy' : 'Gizlilik Politikası'}</a>
      </p>
      <div className={__si.sube1N6}>
        <button className={__si.sa0dsrI} onClick={decline}>
          {isEn ? 'Decline' : 'Reddet'}
        </button>
        <button className={__si.s9Cf1HD} onClick={accept}>
          {isEn ? 'Accept' : 'Kabul Et'}
        </button>
      </div>
    </div>
  )
}

// ── WHATSAPP ──────────────────────────────────────────────
function WhatsAppButton({ isEn }) {
  const [bubbleVisible, setBubbleVisible] = useState(false)

  useEffect(() => {
    // Balon yalnızca geniş ekranda gösterilir: mobilde makale metninin üzerine
    // biniyordu. Çerez banner'ı veya çıkış popup'ı açıkken de çıkmaz.
    if (window.matchMedia('(max-width: 768px)').matches) return
    try { if (sessionStorage.getItem('wa_bubble_shown')) return } catch { return }
    const timer = setTimeout(() => {
      if (document.documentElement.dataset.cerezBanner || document.querySelector('[data-cikis-popup]')) return
      setBubbleVisible(true)
      try { sessionStorage.setItem('wa_bubble_shown', '1') } catch {}
    }, 8000)
    // Balon mobilde makale metninin üzerine biniyor ve kapatma butonu küçük.
    // 10 saniye sonra kendiliğinden kapansın.
    const hide = setTimeout(() => setBubbleVisible(false), 18000)
    return () => { clearTimeout(timer); clearTimeout(hide) }
  }, [])

  return (
    <div className={`yuzen-buton ${__si.suxdWI9}`} style={{ position: 'fixed' }}>
      {bubbleVisible && (
        <div className={__si.sY32jr8} style={{ position: 'relative' }}>
          <button className={__si.s7WRnLH} onClick={() => setBubbleVisible(false)} aria-label="Kapat" style={{ position: 'absolute', top: '-6px' }}>✕</button>
          {isEn ? 'Hi! Have a question about SEO? 👋' : 'Merhaba! SEO ile ilgili bir sorunuz mu var? 👋'}
        </div>
      )}
      <a className={__si.siDHMHJ} href="https://wa.me/905325766383?text=Merhaba%2C%20SEO%20dan%C4%B1%C5%9Fmanl%C4%B1%C4%9F%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
        target="_blank" rel="noreferrer" aria-label="WhatsApp"
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L.057 23.886a.5.5 0 0 0 .613.635l6.163-1.616A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a10 10 0 0 1-5.17-1.438l-.37-.22-3.825 1.003 1.02-3.726-.242-.385A10 10 0 1 1 12 22z"/>
        </svg>
      </a>
      <style jsx>{`
        @keyframes waBubbleIn { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>
    </div>
  )
}

// ── PHONE ─────────────────────────────────────────────────
function PhoneButton() {
  return (
    <a href="tel:+905325766383" className={`yuzen-buton ${__si.sxBxb2Q}`}
      aria-label="Telefonla Ara"
      style={{ position: 'fixed' }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
      </svg>
    </a>
  )
}

// ── READING PROGRESS ──────────────────────────────────────
function ReadingProgress() {
  const [progress, setProgress] = useState(0)
  const router = useRouter()
  const show = router.pathname.includes('/blog/') || router.pathname.includes('/rehber/') || router.pathname.includes('/guides/') || router.pathname.includes('/en/blog/')
  useEffect(() => {
    if (!show) return
    const update = () => {
      const el = document.documentElement
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? (el.scrollTop / total) * 100 : 0)
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [show])
  if (!show) return null
  return (
    <div className={__si.sT8jEVO} style={{ position: 'fixed', top: 'var(--nav-h)' }}>
      <div className={__si.saePs0E} style={{ width: `${progress}%` }} />
    </div>
  )
}

// ── BACK TO TOP ───────────────────────────────────────────
function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  if (!visible) return null
  return (
    <button className={`yuzen-buton ${__si.sKDUFy2}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Yukarı"
      style={{ position: 'fixed' }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>↑</button>
  )
}

// ── APP ───────────────────────────────────────────────────
// ── Google Analytics 4: yalnızca çerez onayı verilmişse yüklenir ──
// Daha önce "Kabul Et" demiş ziyaretçide sayfa açılınca, ilk kez onaylayan ziyaretçide
// onay anında yüklenir. "Reddet" diyen ya da karar vermeyen ziyaretçiye gtag hiç inmez.
// Başlatma kodu public/ga-init.js'te (inline script yok → CSP 'unsafe-inline' gerektirmiyor).
function AnalitikYukleyici() {
  const [izin, setIzin] = useState(false)
  useEffect(() => {
    try { if (localStorage.getItem('cookie_accepted') === '1') setIzin(true) } catch {}
    const onay = () => setIzin(true)
    window.addEventListener('cerez-onay', onay)
    return () => window.removeEventListener('cerez-onay', onay)
  }, [])
  if (!izin) return null
  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-WZBHKP34SD" strategy="afterInteractive" />
      <Script src="/ga-init.js" strategy="afterInteractive" />
    </>
  )
}

export default function App({ Component, pageProps }) {
  const router = useRouter()
  const locale = router.pathname.startsWith('/en/') || router.pathname === '/en' ? 'en' : 'tr'
  const isEn = locale === 'en'
  const [searchOpen, setSearchOpen] = useState(false)

  // Keyboard shortcut: Cmd/Ctrl + K
  useEffect(() => {
    const h = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(s => !s)
      }
    }
    window.addEventListener('keydown', h)

    // Sayfa bileşenleri (ör. 404) aramayı açabilsin diye global bir olay.
    // Prop geçirmek gerekmiyor; her yerden window.dispatchEvent ile tetiklenir.
    const openSearch = () => setSearchOpen(true)
    window.addEventListener('acik-arama', openSearch)

    return () => {
      window.removeEventListener('keydown', h)
      window.removeEventListener('acik-arama', openSearch)
    }
  }, [])

  // Restore scroll position after language switch
  useEffect(() => {
    const saved = sessionStorage.getItem('scrollY')
    if (saved) {
      setTimeout(() => {
        window.scrollTo({ top: parseInt(saved), behavior: 'instant' })
        sessionStorage.removeItem('scrollY')
      }, 100)
    }
  }, [router.pathname])

  // ── hreflang ────────────────────────────────────────────
  // İki dilli bir sitede her sayfanın diğer dildeki karşılığını bildirmek
  // gerekir. Tek tek sayfalara eklemek yerine burada merkezî olarak üretiyoruz;
  // böylece yeni sayfa eklenince unutulma riski kalmıyor.
  // hreflang karşılıklı (reciprocal) olmalı - getAlternates iki yönü de üretir.
  const alternates = getAlternates(router.asPath || router.pathname)

  return (
    <LocaleContext.Provider value={locale}>
      <Head>
        {alternates && <link rel="alternate" hrefLang="tr" href={`${SITE_URL}${alternates.tr}`} key="alt-tr" />}
        {alternates && <link rel="alternate" hrefLang="en" href={`${SITE_URL}${alternates.en}`} key="alt-en" />}
        {alternates && <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${alternates.tr}`} key="alt-x" />}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        {/* RSS: feed okuyucuların ve tarayıcıların keşfedebilmesi için */}
        <link rel="alternate" type="application/rss+xml" title="Fatih Emin Çakıroğlu - Blog" href={`${SITE_URL}/rss.xml`} />
        <meta property="og:type" content="website" key="og-type" />
        <meta property="og:site_name" content="Fatih Emin Çakıroğlu" key="og-site-name" />
        <meta property="og:locale" content={isEn ? 'en_US' : 'tr_TR'} key="og-locale" />
        <meta property="og:image" content="https://fatihemincakiroglu.com/og-image.jpg" key="og-image" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://fatihemincakiroglu.com/og-image.jpg" key="twitter-image" />
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="AN9Hgw1XodseTVx-GX5u_0CXwRxQPaoXmhsnfXX3-QA" />
      </Head>

      {/* Google Analytics 4 yalnızca çerez onayından sonra yüklenir (KVKK + hız). */}
      <AnalitikYukleyici />
      {/* next/font değişkenlerini :root'a taşır; sarmalayıcı div gerekmez. */}
      <style jsx global>{`
        :root {
          --font-body: ${inter.style.fontFamily};
          --font-display: ${playfair.style.fontFamily};
        }
        @media (max-width: 768px) {
          html[data-cerez-banner="acik"] .yuzen-buton { display: none !important; }
        }
      `}</style>

      <ReadingProgress />
      <Navbar onSearchOpen={() => setSearchOpen(true)} isEn={isEn} />
      <main>
        <Component {...pageProps} />
      </main>
      <Footer />
      <WhatsAppButton isEn={isEn} />
      <PhoneButton />
      <BackToTop />
      <CookieBanner isEn={isEn} />
      <ExitIntentPopup />
      {searchOpen && <GlobalSearch isEn={isEn} onClose={() => setSearchOpen(false)} />}
    </LocaleContext.Provider>
  )
}
