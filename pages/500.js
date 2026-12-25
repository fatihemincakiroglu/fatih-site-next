import __si from '../styles/si/pages/500.module.css'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function ServerError() {
  const router = useRouter()
  const isEn = router.pathname.startsWith('/en')
  return (
    <>
      <Head>
        <title>{isEn ? 'Something Went Wrong | Fatih Emin Çakıroğlu' : 'Bir Hata Oluştu | Fatih Emin Çakıroğlu'}</title>
        {/* Hata sayfalarının indekslenmesi istenmez. */}
        <meta name="robots" content="noindex, follow" />
      </Head>
    <div className={__si.smLevIe}>
      <div className={__si.sO44EFR}>
        <div className={__si.smvM0Vu}>500</div>
        <h1 className={__si.s4YGUP7}>
          {isEn ? 'Something went wrong' : 'Bir hata oluştu'}
        </h1>
        <p className={__si.sjOZomh}>
          {isEn ? 'Our server encountered an unexpected error. Please try again.' : 'Sunucumuzda beklenmedik bir hata oluştu. Lütfen tekrar deneyin.'}
        </p>
        <div className={__si.svlngFU}>
          <button className={__si.sojfKT7} onClick={() => router.reload()}>
            {isEn ? '↺ Try Again' : '↺ Tekrar Dene'}
          </button>
          <Link className={__si.sAVmhjA} href="/">
            {isEn ? '← Go Home' : '← Ana Sayfaya Dön'}
          </Link>
        </div>
      </div>
    </div>
    </>
  )
}
