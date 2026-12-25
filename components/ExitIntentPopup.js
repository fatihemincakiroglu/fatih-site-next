import __si from '../styles/si/components/ExitIntentPopup.module.css'
import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const SESSION_KEY = 'exit_popup_shown'

export default function ExitIntentPopup() {
  const router = useRouter()
  const isEn = router.pathname.startsWith('/en')
  const [visible, setVisible] = useState(false)
  const shownRef = useRef(false)

  useEffect(() => {
    // Zaten bu oturumda gösterildiyse veya iletişim/randevu sayfasındaysak hiç tetikleme
    if (typeof window === 'undefined') return
    try { if (sessionStorage.getItem(SESSION_KEY)) return } catch { return }
    if (['/iletisim', '/randevu', '/en/contact', '/en/book-a-call'].includes(router.pathname)) return

    const trigger = () => {
      if (shownRef.current) return
      // Çerez banner'ı açıkken popup açılmaz (mobilde ikisi üst üste biniyordu).
      if (document.documentElement.dataset.cerezBanner) return
      shownRef.current = true
      try { sessionStorage.setItem(SESSION_KEY, '1') } catch {}
      setVisible(true)
    }

    // 1) Fareli cihazlarda: imleç pencerenin üstünden çıkarken (exit intent)
    const onMouseLeave = (e) => {
      if (e.clientY <= 0) trigger()
    }
    document.addEventListener('mouseleave', onMouseLeave)

    // 2) Dokunmatik cihazlarda: sayfanın büyük kısmı okunduğunda - ama blog,
    //    rehber ve ilçe sayfalarında DEĞİL (okuma ortasında açılan popup
    //    deneyimi bozuyordu) ve sayfada en az 30 saniye geçtikten sonra.
    const dokunmatik = window.matchMedia('(hover: none)').matches
    const okumaSayfasi = /^\/(en\/)?(blog|rehber|guides)\//.test(router.pathname) || router.pathname === '/[konum]'
    const acilis = Date.now()
    const onScroll = () => {
      if (Date.now() - acilis < 30000) return
      const scrolled = window.scrollY + window.innerHeight
      const total = document.documentElement.scrollHeight
      if (total > 0 && scrolled / total > 0.7) trigger()
    }
    const scrollDinle = dokunmatik && !okumaSayfasi
    if (scrollDinle) window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      document.removeEventListener('mouseleave', onMouseLeave)
      if (scrollDinle) window.removeEventListener('scroll', onScroll)
    }
  }, [router.pathname])

  // Esc ile kapatma
  useEffect(() => {
    if (!visible) return
    const onKey = (e) => { if (e.key === 'Escape') setVisible(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [visible])

  if (!visible) return null

  const t = isEn ? {
    badge: 'BEFORE YOU GO',
    title: 'Want a free SEO audit?',
    desc: 'I\'ll review your site\'s technical SEO health and send you a short, actionable report, no strings attached.',
    btn: 'Get my free audit →',
    dismiss: 'No thanks, maybe later',
  } : {
    badge: 'GİTMEDEN ÖNCE',
    title: 'Ücretsiz SEO denetimi ister misiniz?',
    desc: 'Sitenizin teknik SEO durumunu inceleyip kısa, uygulanabilir bir rapor göndereyim, hiçbir şart yok.',
    btn: 'Ücretsiz denetimimi al →',
    dismiss: 'Hayır, belki sonra',
  }

  return (
    <div className={__si.svan0tj}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cikis-popup-baslik"
      data-cikis-popup=""
      onClick={() => setVisible(false)}
      style={{ position: 'fixed' }}
    >
      <div className={__si.sIvoz6l}
        onClick={e => e.stopPropagation()}
        style={{ position: 'relative' }}
      >
        <button className={__si.sRisg6U} autoFocus onClick={() => setVisible(false)} aria-label={isEn ? 'Close' : 'Kapat'} style={{ position: 'absolute', top: '16px' }}>✕</button>

        <div className={__si.sGa9xJe}>{t.badge}</div>
        <div className={__si.sA5RAYH}>🎯</div>
        <h3 className={__si.sJ8NnI9} id="cikis-popup-baslik">{t.title}</h3>
        <p className={__si.s8XoGdx}>{t.desc}</p>

        <Link className={__si.sSKFcMu} href={isEn ? '/en/book-a-call' : '/randevu'} onClick={() => setVisible(false)}>
          {t.btn}
        </Link>
        <button className={__si.sz67sC1} onClick={() => setVisible(false)}>
          {t.dismiss}
        </button>
      </div>
      <style jsx>{`
        @keyframes popupFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes popupPop { from { opacity: 0; transform: scale(0.94) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
      `}</style>
    </div>
  )
}
