import __si from '../styles/si/pages/404.module.css'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function NotFound() {
  const router = useRouter()
  const isEn = router.pathname.startsWith('/en')
  return (
    <>
      <Head>
        <title>{isEn ? 'Page Not Found | Fatih Emin Çakıroğlu' : 'Sayfa Bulunamadı | Fatih Emin Çakıroğlu'}</title>
        {/* Hata sayfalarının indekslenmesi istenmez. */}
        <meta name="robots" content="noindex, follow" />
      </Head>
    <div className={__si.smLevIe}>
      <div className={__si.sO44EFR}>
        <div className={__si.smvM0Vu}>404</div>
        <h1 className={__si.sfQOx74}>
          {isEn ? 'Page Not Found' : 'Sayfa Bulunamadı'}
        </h1>
        <p className={__si.sH6GNqU}>
          {isEn ? 'The page you\'re looking for doesn\'t exist or has been moved.' : 'Aradığınız sayfa mevcut değil veya taşınmış olabilir.'}
        </p>
        {/* Arama: 404'e düşen kullanıcıyı link listesine mahkum etmek yerine
            aradığını doğrudan bulmasına izin verir. Sitede zaten çalışan global
            aramayı _app'teki 'acik-arama' olayıyla tetikliyoruz. */}
        <button className={__si.sL0RtUa}
          onClick={() => window.dispatchEvent(new Event('acik-arama'))}>
          <span aria-hidden="true">🔍</span>
          <span className={__si.sY0oovq}>{isEn ? 'Search the site…' : 'Sitede ara…'}</span>
          <span className={__si.sgFn2bV}>⌘K</span>
        </button>

        <div className={__si.svlngFU}>
          <Link className={__si.svUG9OW} href="/">
            {isEn ? '← Go Home' : '← Ana Sayfaya Dön'}
          </Link>
          <Link className={__si.sAVmhjA} href={isEn ? '/en/contact' : '/iletisim'}>
            {isEn ? 'Contact' : 'İletişim'}
          </Link>
        </div>
        <div className={__si.smLyo4c}>
          {[
            { tr: 'SEO Danışmanlığı', en: 'SEO Consulting', href: '/seo-uzmani' },
            { tr: 'GEO Danışmanlığı', en: 'GEO Consulting', href: '/geo-uzmani' },
            { tr: 'Blog', en: 'Blog', href: '/blog' },
            { tr: 'SSS', en: 'FAQ', href: '/sss' },
          ].map((l, i) => (
            <Link className={__si.sKVbjH5} key={i} href={l.href}>
              {isEn ? l.en : l.tr} →
            </Link>
          ))}
        </div>
      </div>
    </div>
    </>
  )
}
