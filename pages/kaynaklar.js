import __si from '../styles/si/pages/kaynaklar.module.css'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import LeadMagnet from '../components/LeadMagnet';
import { KONTROL_LISTELERI } from '../lib/kontrol-listeleri';

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const kaynaklar = isEn ? [
    { url: '/en/seo-guide', ikon: '📖', baslik: 'SEO Guide', aciklama: 'Comprehensive guide on technical SEO, content and backlinks.', yeni: false },
    { url: '/en/geo-guide', ikon: '🤖', baslik: 'GEO Guide', aciklama: 'Complete guide on generative engine optimization strategies.', yeni: true },
    { url: '/en/ai-glossary', ikon: '📚', baslik: 'AI Glossary', aciklama: '125+ SEO, GEO and AI terms explained.', yeni: false },
    { url: '/en/faq', ikon: '❓', baslik: 'FAQ', aciklama: 'Most frequently asked questions about SEO consulting.', yeni: false },
    { url: '/en/guides', ikon: '🗺️', baslik: 'Guides', aciklama: 'Guides covering all topics from technical SEO to GEO.', yeni: false },
  ] : [
    { url: '/seo-rehberi', ikon: '📖', baslik: 'SEO Rehberi', aciklama: 'Teknik SEO, içerik ve backlink hakkında kapsamlı rehber.', yeni: false },
    { url: '/geo-rehberi', ikon: '🤖', baslik: 'GEO Rehberi', aciklama: 'Generative engine optimization stratejileri hakkında eksiksiz rehber.', yeni: true },
    { url: '/ai-sozluk', ikon: '📚', baslik: 'AI Sözlük', aciklama: '125+ SEO, GEO ve AI teriminin açıklaması.', yeni: false },
    { url: '/sss', ikon: '❓', baslik: 'SSS', aciklama: 'SEO danışmanlığı hakkında en sık sorulan sorular.', yeni: false },
    { url: '/rehber', ikon: '🗺️', baslik: 'Rehberler', aciklama: 'Teknik SEO\'dan GEO\'ya tüm konuları kapsayan rehberler.', yeni: false },
  ]
  const t = {
    title: isEn ? 'SEO Resources | Fatih Emin Çakıroğlu' : 'SEO Kaynakları | Fatih Emin Çakıroğlu',
    badge: isEn ? 'RESOURCES' : 'KAYNAKLAR',
    h1: isEn ? 'SEO & GEO Resources' : 'SEO & GEO Kaynakları',
    desc: isEn ? 'Guides, glossaries and tools to improve your SEO and GEO knowledge.' : 'SEO ve GEO bilginizi geliştirmek için rehberler, sözlükler ve araçlar.',
    newBadge: isEn ? 'NEW' : 'YENİ',
    explore: isEn ? 'Explore →' : 'İncele →',
    breadcrumb: isEn ? ['Home', 'Resources'] : ['Ana Sayfa', 'Kaynaklar'],
  }
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={isEn ? 'Useful resources, free tools and comprehensive guides for SEO and digital marketing. Discover content designed to support your organic growth journey.' : 'SEO ve dijital pazarlama için faydalı kaynaklar, ücretsiz araçlar ve rehberler bir arada. Organik büyümenizi destekleyecek içerikleri keşfedin.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/resources' : 'https://fatihemincakiroglu.com/kaynaklar'} />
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
            <h1 className={__si.snGY7yR}>{t.h1}</h1>
            <p className={__si.sVYWz7D}>{t.desc}</p>
          </div>
        </div>
        <div className={__si.sv4vksh}>
          <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {kaynaklar.map((k, i) => (
              <Link className={__si.sFTiXdc} key={i} href={k.url}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.07)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
                <div className={__si.sAk6TQ2}>
                  <span className={__si.sZlE1P5}>{k.ikon}</span>
                  {k.yeni && <span className={__si.sqBcMS3}>{t.newBadge}</span>}
                </div>
                <h3 className={__si.sMDZ12y}>{k.baslik}</h3>
                <p className={__si.sysf00r}>{k.aciklama}</p>
                <span className={__si.sLjdpNS}>{t.explore}</span>
              </Link>
            ))}
          </div>
          <section className={__si.sUxITkL} id="kontrol-listeleri" aria-labelledby="kl-baslik">
            <h2 className={__si.skSAGer} id="kl-baslik">
              {isEn ? 'Free checklists (PDF)' : 'Ücretsiz kontrol listeleri (PDF)'}
            </h2>
            <p className={__si.s1y6xKm}>
              {isEn
                ? 'Printable checklists with priorities and a "how to check" note for every item. Enter your email and the PDF downloads straight away.'
                : 'Her maddesinde öncelik ve "nasıl kontrol edilir" notu olan, yazdırılabilir kontrol listeleri. E-postanızı girin, PDF hemen insin.'}
            </p>
            <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 420px), 1fr))' }}>
              {KONTROL_LISTELERI.map(l => <LeadMagnet key={l.id} isEn={isEn} compact liste={l.id} />)}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
