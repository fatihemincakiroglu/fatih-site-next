import __si from '../styles/si/pages/randevu.module.css'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const t = {
    title: isEn ? 'Book a Free SEO Call | Fatih Emin Çakıroğlu' : 'Ücretsiz SEO Görüşmesi | Fatih Emin Çakıroğlu',
    h1: isEn ? 'Free Discovery Call' : 'Ücretsiz Keşif Görüşmesi',
    desc: isEn ? 'In 30 minutes, I evaluate your site and share a custom SEO & GEO roadmap.' : '30 dakikada sitenizi değerlendirip özel SEO & GEO yol haritanızı paylaşıyorum.',
    breadcrumb: isEn ? ['Home', 'Book a Call'] : ['Ana Sayfa', 'Randevu'],
    steps: isEn
      ? [{ n:'01', t:'You book a time', d:'Select a suitable time slot for you.' }, { n:'02', t:'We meet online', d:'30-minute Google Meet or Zoom call.' }, { n:'03', t:'You get your roadmap', d:'Custom SEO & GEO strategy tailored to your goals.' }]
      : [{ n:'01', t:'Zamanı seçin', d:'Size uygun bir zaman dilimi seçin.' }, { n:'02', t:'Online görüşelim', d:'30 dakikalık Google Meet veya Zoom görüşmesi.' }, { n:'03', t:'Yol haritanızı alın', d:'Hedeflerinize özel SEO & GEO stratejisi.' }],
    btn: isEn ? 'Send a Message to Book →' : 'Randevu İçin Mesaj Gönder →',
    alt: isEn ? 'or send a message directly' : 'veya direkt mesaj gönderin',
    free: isEn ? '✓ Completely free · No obligation' : '✓ Tamamen ücretsiz · Yükümlülük yok',
  }
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={isEn ? "Book a free SEO discovery call. I'll analyze your website and create a custom roadmap that reveals your organic growth opportunities and next steps." : 'Ücretsiz SEO keşif görüşmesi için randevu alın. Sitenizi analiz edip organik büyüme fırsatlarını gösteren size özel bir yol haritası hazırlıyorum.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/book-a-call' : 'https://fatihemincakiroglu.com/randevu'} />
      </Head>
      <div className={__si.s6XCpt9}>
        <div className={__si.swm5nIU}>
          <div className={__si.s2Ax4pw}>
            <Link className={__si.srq4xF1} href={isEn ? "/en" : "/"}>{t.breadcrumb[0]}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumb[1]}</span>
          </div>
        </div>
        <div className={__si.spaumrj}>
          <h1 className={__si.syc3ZP3}>{t.h1}</h1>
          <p className={__si.siivPRx}>{t.desc}</p>
          <div className={__si.s0woPDH}>
            {t.steps.map((s, i) => (
              <div className={__si.sxOILSr} key={i}>
                <span className={__si.sRhhIQU}>{s.n}</span>
                <div>
                  <h3 className={__si.sTOk47Q}>{s.t}</h3>
                  <p className={__si.seXsDz4}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
          <Link className={__si.svolxY5} href={isEn ? "/en/contact" : "/iletisim"}>{t.btn}</Link>
          <p className={__si.sOTAvm5}>{t.free}</p>
        </div>
      </div>
    </>
  );
}
