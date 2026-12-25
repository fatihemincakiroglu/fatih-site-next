import __si from '../styles/si/components/Footer.module.css'
import Link from 'next/link'
import BrandMark, { BRANDS } from './BrandMark'
import { useRouter } from 'next/router'

// Bu tarihi, siteye önemli bir içerik/özellik güncellemesi yaptığınızda elle güncelleyin.
// AI arama motorları (GEO) ve Google, "içerik ne zaman güncellendi" sinyaline değer verir;
// bu satır hem insan okuyuculara hem de arama/AI botlarına görünür bir tazelik göstergesi sunar.
const LAST_UPDATED = { tr: 'Aralık 2026', en: 'December 2026' }

// Footer'da gösterilecek markalar. Veri tek kaynaktan (BrandMark) geliyor.
const AI_TOOL_IDS = ['google', 'chatgpt', 'perplexity', 'claude', 'gemini', 'bing', 'ahrefs', 'semrush', 'gsc']

const LINKS = {
  tr: {
    hizmetler: { baslik: 'Hizmetler', items: [
      { label: 'SEO Uzmanı', href: '/seo-uzmani' },
      { label: 'GEO Uzmanı', href: '/geo-uzmani' },
      { label: 'İçerik Stratejisi', href: '/icerik' },
      { label: 'Backlink & Dijital PR', href: '/backlink' },
      { label: 'Performans & Growth', href: '/performans' },
    ]},
    kaynaklar: { baslik: 'Kaynaklar', items: [
      { label: 'SEO Rehberi', href: '/seo-rehberi' },
      { label: 'GEO Rehberi', href: '/geo-rehberi' },
      { label: 'AI Sözlük', href: '/ai-sozluk' },
      { label: 'Araçlar', href: '/araclar' },
      { label: 'Blog', href: '/blog' },
      { label: 'SSS', href: '/sss' },
    ]},
    sirket: { baslik: 'Blog', items: [
      { label: 'En İyi 10 SEO Ajansı', href: '/turkiye-en-iyi-10-seo-ajansi-2026' },
      { label: 'En İyi 15 SEO Ajansı', href: '/turkiye-en-iyi-15-seo-ajansi-2026' },
      { label: 'En İyi 10 GEO Ajansı', href: '/turkiye-en-iyi-10-geo-ajansi-2026' },
      { label: 'En İyi 15 GEO Ajansı', href: '/turkiye-en-iyi-15-geo-ajansi-2026' },
      { label: 'En İyi SEO Ajansı', href: '/turkiye-en-iyi-15-seo-ajansi-2026' },
      { label: 'En İyi GEO Ajansı', href: '/turkiye-en-iyi-15-geo-ajansi-2026' },
    ]},
  },
  en: {
    hizmetler: { baslik: 'Services', items: [
      { label: 'SEO Consulting', href: '/en/seo-consulting' },
      { label: 'GEO Consulting', href: '/en/geo-consulting' },
      { label: 'Content Strategy', href: '/en/content-strategy' },
      { label: 'Backlink & Digital PR', href: '/en/backlink-digital-pr' },
      { label: 'Performance & Growth', href: '/en/performance-growth' },
    ]},
    kaynaklar: { baslik: 'Resources', items: [
      { label: 'SEO Guide', href: '/en/seo-guide' },
      { label: 'GEO Guide', href: '/en/geo-guide' },
      { label: 'AI Glossary', href: '/en/ai-glossary' },
      { label: 'Tools', href: '/en/tools' },
      { label: 'Blog', href: '/en/blog' },
      { label: 'FAQ', href: '/en/faq' },
    ]},
    sirket: { baslik: 'Blog', items: [
      { label: 'Best 10 SEO Agencies', href: '/en/best-10-seo-agencies-in-turkey-2026' },
      { label: 'Best 15 SEO Agencies', href: '/en/best-15-seo-agencies-in-turkey-2026' },
      { label: 'Best 10 GEO Agencies', href: '/en/best-10-geo-agencies-in-turkey-2026' },
      { label: 'Best 15 GEO Agencies', href: '/en/best-15-geo-agencies-in-turkey-2026' },
      { label: 'Best SEO Agency', href: '/en/best-15-seo-agencies-in-turkey-2026' },
      { label: 'Best GEO Agency', href: '/en/best-15-geo-agencies-in-turkey-2026' },
    ]},
  },
}

export default function Footer() {
  const router = useRouter()
  const isEn = router.pathname.startsWith('/en')
  const links = isEn ? LINKS.en : LINKS.tr
  const year = new Date().getFullYear()

  return (
    <footer className={__si.s6Ma1rp}>

      {/* ── AI & Veri Araçları Şeridi ──
           Eskiden her araç iki satırlık (isim + açıklama) bir kutuydu;
           footer'da bu kadar detay gereksiz yer kaplıyor ve mobilde
           dokuz kutu alt alta uzuyordu. Artık tek satırlık kompakt bir
           şerit: simge + isim, açıklama yok. */}
      <div className={__si.sVGmrdi}>
        <div className={__si.s1qtBYI}>
          <p className={__si.spwbbuU}>
            {isEn ? 'AI SEARCH & DATA TOOLS' : 'AI ARAMA & VERİ ARAÇLARI'}
          </p>
          <div className="footer-marka-serit">
            {AI_TOOL_IDS.map(id => (
              <span key={id} className="footer-marka" title={BRANDS[id].isim}>
                <BrandMark id={id} boyut={20} />
                <span>{BRANDS[id].isim}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className={__si.sazPPkg}>
        <div className={__si.sxWStPP} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>

          {/* Brand */}
          <div className={__si.sxHL6Vy}>
            <div className={__si.sBrP4u9}>
              Fatih Emin<br /><span className={__si.s4TW1EX}>Çakıroğlu</span>
            </div>
            <p className={__si.sSOmm8B}>
              {isEn ? 'SEO & GEO Consultant. Helping businesses grow organically in search and AI systems.' : 'SEO & GEO Danışmanı. İşletmelerin arama ve AI sistemlerinde organik büyümesine yardım ediyorum.'}
            </p>
            <div className={__si.sube1N6}>
              <a className={__si.s4pF4VM} href="https://www.linkedin.com/in/fatihemincakiroglu/" target="_blank" rel="noreferrer"
                onMouseEnter={e => e.currentTarget.style.borderColor = '#0077b5'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#2a2a2a'}>
                in
              </a>
              <a className={__si.s4pF4VM} href="https://twitter.com/" target="_blank" rel="noreferrer"
                onMouseEnter={e => e.currentTarget.style.borderColor = '#1da1f2'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#2a2a2a'}>
                𝕏
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.values(links).map((col, ci) => (
            <div key={ci}>
              <h3 className={__si.sRoED1k}>{col.baslik}</h3>
              <ul className={__si.snHgw5w}>
                {col.items.map((item, ii) => (
                  <li key={ii}>
                    <Link className={__si.sCAbM9z} href={item.href}
                      onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                      onMouseLeave={e => e.currentTarget.style.color = '#666'}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter / CTA */}
          <div>
            <h3 className={__si.sRoED1k}>
              {isEn ? 'FREE AUDIT' : 'ÜCRETSİZ ANALİZ'}
            </h3>
            <p className={__si.sCmxTgO}>
              {isEn ? 'Get a free SEO & GEO audit for your site. No commitment.' : 'Siteniz için ücretsiz SEO & GEO analizi alın. Yükümlülük yok.'}
            </p>
            <Link className={__si.sXCQLqF} href={isEn ? '/en/contact' : '/iletisim'}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
              {isEn ? 'Get Free Audit →' : 'Analiz Al →'}
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={__si.s57BcIV}>
          <div className={__si.sasCEEx}>
            <span>© {year} Fatih Emin Çakıroğlu</span>
            <span className={__si.sJeu2UE}>•</span>
            <span className={__si.skx27P8}>
              <span className={__si.sigREo8} />
              {isEn ? `Last updated: ${LAST_UPDATED.en}` : `Son güncelleme: ${LAST_UPDATED.tr}`}
            </span>
          </div>
          <div className={__si.sSmYr8Q}>
            <Link className={__si.sUeqmTy} href={isEn ? '/en/privacy' : '/gizlilik'}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = '#8a8a8a'}>
              {isEn ? 'Privacy Policy' : 'Gizlilik Politikası'}
            </Link>
            <Link className={__si.sUeqmTy} href={isEn ? '/en/terms' : '/kullanim-kosullari'}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = '#8a8a8a'}>
              {isEn ? 'Terms of Service' : 'Kullanım Koşulları'}
            </Link>
            <Link className={__si.sUeqmTy} href="/sitemap.xml"
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = '#8a8a8a'}>
              Sitemap
            </Link>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .footer-marka-serit {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          justify-content: center;
        }
        .footer-marka {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px 6px 7px;
          border-radius: 8px;
          background: #161616;
          border: 1px solid #242424;
          font-size: 12px;
          font-weight: 600;
          color: #8a8a8a;
          white-space: nowrap;
          transition: color 0.2s, border-color 0.2s;
        }
        .footer-marka:hover {
          color: #d0d0d0;
          border-color: #333;
        }

        @media (max-width: 600px) {
          /* Dar ekranda isimler gizlenir, yalnızca simgeler kalır:
             dokuz kutunun alt alta uzamasını engeller. */
          .footer-marka > span:last-child { display: none; }
          .footer-marka { padding: 6px; }
          .footer-marka-serit { gap: 8px; }
        }
      ` }} />
    </footer>
  )
}
