import __si from '../styles/si/pages/fiyatlandirma.module.css'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const t = {
    title: isEn ? 'SEO Consulting Pricing | Fatih Emin Çakıroğlu' : 'SEO Danışmanlığı Fiyatları | Fatih Emin Çakıroğlu',
    badge: isEn ? 'PRICING' : 'FİYATLANDIRMA',
    h1: isEn ? 'Transparent Pricing' : 'Şeffaf Fiyatlandırma',
    desc: isEn ? 'Monthly retainer, project-based or one-time SEO audit options.' : 'Aylık retainer, proje bazlı veya tek seferlik SEO denetim seçenekleri.',
    breadcrumb: isEn ? ['Home','Pricing'] : ['Ana Sayfa','Fiyatlandırma'],
    notitle: isEn ? 'Custom Quote' : 'Özel Teklif',
    nodesc: isEn ? 'Every project is unique. I prepare a custom proposal based on your site size, competition level and goals.' : 'Her proje benzersizdir. Site büyüklüğünüz, rekabet seviyeniz ve hedeflerinize göre özel teklif hazırlarım.',
    nobtn: isEn ? 'Get a Free Quote →' : 'Ücretsiz Teklif Al →',
    paketler: isEn ? [
      { isim: 'SEO Audit', aciklama: 'One-time comprehensive SEO audit.', ozellikler: ['100+ checkpoint technical audit','Keyword opportunity analysis','Competitor gap analysis','Prioritized action plan','30-min presentation call'], fiyat: 'From $500', btn: 'Get Started', popular: false },
      { isim: 'Monthly Retainer', aciklama: 'Ongoing SEO consulting for continuous growth.', ozellikler: ['Technical SEO management','Content strategy & production','Backlink building','Monthly reporting','Priority support'], fiyat: 'Custom Quote', btn: 'Get a Quote', popular: true },
      { isim: 'GEO Package', aciklama: 'AI search visibility optimization.', ozellikler: ['AI Overview optimization','LLMs.txt implementation','Entity & schema setup','GEO performance tracking','Monthly GEO report'], fiyat: 'Custom Quote', btn: 'Get a Quote', popular: false },
    ] : [
      { isim: 'SEO Denetimi', aciklama: 'Tek seferlik kapsamlı SEO denetimi.', ozellikler: ['100+ kontrol noktası teknik denetim','Anahtar kelime fırsat analizi','Rakip boşluk analizi','Önceliklendirilmiş aksiyon planı','30 dk sunum görüşmesi'], fiyat: '$500\'den başlar', btn: 'Başlayalım', popular: false },
      { isim: 'Aylık Retainer', aciklama: 'Sürekli büyüme için devam eden SEO danışmanlığı.', ozellikler: ['Teknik SEO yönetimi','İçerik stratejisi ve üretimi','Backlink inşası','Aylık raporlama','Öncelikli destek'], fiyat: 'Özel Teklif', btn: 'Teklif Al', popular: true },
      { isim: 'GEO Paketi', aciklama: 'Yapay zekâ arama görünürlüğü optimizasyonu.', ozellikler: ['AI Overview optimizasyonu','LLMs.txt implementasyonu','Entity & schema kurulumu','GEO performans takibi','Aylık GEO raporu'], fiyat: 'Özel Teklif', btn: 'Teklif Al', popular: false },
    ],
    popularBadge: isEn ? 'Most Popular' : 'En Popüler',
  }
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={isEn ? 'SEO consulting packages and pricing. Monthly retainer, project-based work and one-time technical SEO audit options to fit your budget and goals.' : 'Aylık retainer, proje bazlı çalışma ve tek seferlik teknik SEO denetimi seçenekleriyle SEO danışmanlık paketleri. Bütçenize uygun çözümü bulun.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/pricing' : 'https://fatihemincakiroglu.com/fiyatlandirma'} />
      </Head>
      <div className={__si.s6XCpt9}>
        <div className={__si.swm5nIU}>
          <div className={__si.s2Ax4pw}>
            <Link className={__si.srq4xF1} href={isEn ? "/en" : "/"}>{t.breadcrumb[0]}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumb[1]}</span>
          </div>
        </div>
        <div className={__si.spx0rKZ}>
          <div className={__si.swj1Pn6}>
            <span className={__si.s35CxhV}>{t.badge}</span>
            <h1 className={__si.snGY7yR}>{t.h1}</h1>
            <p className={__si.sVYWz7D}>{t.desc}</p>
          </div>
        </div>
        <div className={__si.sv4vksh}>
          <div className={__si.slpvzkX} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {t.paketler.map((p, i) => (
              <div className={__si.sx7Upgx} key={i} style={{ borderRadius: '16px', border: p.popular ? '2px solid var(--orange)' : '1px solid #eee', position: 'relative' }}>
                {p.popular && <div className={__si.sx98wUW} style={{ position: 'absolute', top: '-12px' }}>{t.popularBadge}</div>}
                <h3 className={__si.sEHj79M}>{p.isim}</h3>
                <p className={__si.srDoi91}>{p.aciklama}</p>
                <div className={__si.sJmNDZ9} style={{ color: p.popular ? 'var(--orange)' : '#111' }}>{p.fiyat}</div>
                <div className={__si.sYFxUxk}>
                  {p.ozellikler.map((o, j) => (
                    <div className={__si.spUlyxR} key={j}>
                      <span className={__si.ssf8IK3}>✓</span> {o}
                    </div>
                  ))}
                </div>
                <Link className={__si.s9GOgCn} href={isEn?'/en/contact':'/iletisim'} style={{ borderRadius: '8px', background: p.popular ? 'var(--orange)' : '#f8f7f5', color: p.popular ? '#fff' : '#333', border: p.popular ? 'none' : '1px solid #eee' }}>{p.btn}</Link>
              </div>
            ))}
          </div>
          <div className={__si.sZr6bxb}>
            <h2 className={__si.sfGq7iV}>{t.notitle}</h2>
            <p className={__si.ssQcNpb}>{t.nodesc}</p>
            <Link className={__si.sS8DWv6} href={isEn?'/en/contact':'/iletisim'}>{t.nobtn}</Link>
          </div>
        </div>
      </div>
    </>
  )
}
