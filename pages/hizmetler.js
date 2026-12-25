import __si from '../styles/si/pages/hizmetler.module.css'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const hizmetler = isEn ? [
    { url: '/seo-uzmani', ikon: '🔍', baslik: 'SEO Consulting', aciklama: 'Technical + strategy + content for end-to-end organic growth.' },
    { url: '/icerik', ikon: '✍️', baslik: 'Content Strategy', aciklama: 'Content production aligned with search intent, driving conversions.' },
    { url: '/geo-uzmani', ikon: '🤖', baslik: 'GEO Consulting', aciklama: 'Be visible in ChatGPT, Perplexity and AI Overview.' },
    { url: '/backlink', ikon: '🔗', baslik: 'Backlink & Digital PR', aciklama: 'Editorial links, media relations, brand signals.' },
    { url: '/performans', ikon: '📈', baslik: 'Performance & Growth', aciklama: 'Measurable traffic and revenue growth.' },
  ] : [
    { url: '/seo-uzmani', ikon: '🔍', baslik: 'SEO Danışmanlığı', aciklama: 'Teknik + strateji + içerik ile uçtan uca organik büyüme.' },
    { url: '/icerik', ikon: '✍️', baslik: 'İçerik Stratejisi', aciklama: 'Arama niyetine oturan, dönüşüm getiren içerik üretimi.' },
    { url: '/geo-uzmani', ikon: '🤖', baslik: 'GEO Danışmanlığı', aciklama: 'ChatGPT, Perplexity ve AI Overview\u2019da görünür olun.' },
    { url: '/backlink', ikon: '🔗', baslik: 'Backlink & Dijital PR', aciklama: 'Editoryal link, yayın ilişkileri, marka sinyali.' },
    { url: '/performans', ikon: '📈', baslik: 'Performans & Growth', aciklama: 'Ölçümlenebilir trafik ve gelir artışı.' },
  ]
  const t = {
    title: isEn ? 'SEO & Digital Marketing Services | Fatih Emin' : 'SEO ve Dijital Pazarlama Hizmetleri | Fatih Emin',
    badge: isEn ? 'SERVICES' : 'HİZMETLER',
    h1a: isEn ? 'SEO, GEO and organic growth' : 'SEO, GEO ve organik büyüme',
    h1b: isEn ? 'consulting services' : 'danışmanlık hizmetleri',
    desc: isEn ? 'End-to-end organic growth consulting for your business with technical SEO, GEO, content strategy and backlink services.' : 'Teknik SEO, GEO, içerik stratejisi ve backlink hizmetleriyle işletmeniz için uçtan uca organik büyüme danışmanlığı.',
    detay: isEn ? 'Details →' : 'Detaylar →',
    breadcrumb: isEn ? ['Home', 'Services'] : ['Ana Sayfa', 'Hizmetler'],
    ctaTitle: isEn ? 'Which service is right for you?' : 'Hangi hizmet size uygun?',
    ctaDesc: isEn ? 'I evaluate your goals and suggest the best strategy.' : 'Hedeflerinizi değerlendirip en uygun stratejiyi öneririm.',
    ctaBtn: isEn ? 'Get in Touch →' : 'İletişime Geç →',
  }
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={isEn ? "SEO and GEO consulting, content strategy, backlink building and performance marketing services designed to accelerate your business's organic growth." : 'SEO ve GEO danışmanlığı, içerik stratejisi, backlink inşası ve performans pazarlama hizmetleriyle işletmenizin organik büyümesini hızlandırın.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/services' : 'https://fatihemincakiroglu.com/hizmetler'} />
      </Head>
      <div className={__si.s6XCpt9}>
        <div className={__si.swm5nIU}>
          <div className={__si.s2Ax4pw}>
            <Link className={__si.srq4xF1} href={isEn ? "/en" : "/"}>{t.breadcrumb[0]}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumb[1]}</span>
          </div>
        </div>
        <div className={__si.sQv4Rrr}>
          <div className={__si.swj1Pn6}>
            <span className={__si.s35CxhV}>{t.badge}</span>
            <h1 className={__si.stjNlLH}>
              {t.h1a} <span className={__si.sxZGVjx}>{t.h1b}</span>
            </h1>
            <p className={__si.s41ekx6}>{t.desc}</p>
          </div>
        </div>
        <div className={__si.sv4vksh}>
          <div className={__si.srS6G20} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {hizmetler.map((h, i) => (
              <Link className={__si.sjApi8O} key={i} href={h.url}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.07)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
                <div className={__si.sJejPSi}>{h.ikon}</div>
                <h3 className={__si.sMDZ12y}>{h.baslik}</h3>
                <p className={__si.sysf00r}>{h.aciklama}</p>
                <span className={__si.sLjdpNS}>{t.detay}</span>
              </Link>
            ))}
          </div>
          <div className={__si.suOxTVk}>
            <h2 className={__si.slPRB6r}>{t.ctaTitle}</h2>
            <p className={__si.svHILDU}>{t.ctaDesc}</p>
            <Link className={__si.sS8DWv6} href={isEn?'/en/contact':'/iletisim'}>{t.ctaBtn}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
