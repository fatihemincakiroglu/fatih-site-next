import __si from '../styles/si/components/LeadMagnet.module.css'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { listeBul } from '../lib/kontrol-listeleri'

// Ücretsiz PDF formu. E-posta /api/lead üzerinden size iletilir (bkz.
// pages/api/lead.js), ardından PDF indirmesi başlar. Kayıt başarısız olursa
// ziyaretçi engellenmez: hata mesajıyla birlikte doğrudan indirme linki gösterilir.
// liste: lib/kontrol-listeleri.js'teki liste id'si (varsayılan: teknik SEO denetimi).
export default function LeadMagnet({ isEn = false, compact = false, liste = 'teknik-seo-denetim' }) {
  const router = useRouter()
  const L = listeBul(liste)
  const dil = isEn ? L.en : L.tr
  const PDF_URL = dil.pdf
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState('idle') // idle | sending | done | error | failed

  const t = isEn ? {
    badge: 'FREE PDF',
    title: dil.baslik,
    desc: `${dil.aciklama} ${L.madde} checks in ${L.bolum} sections.`,
    placeholder: 'Your email address',
    btn: 'Send me the PDF →',
    sending: 'Sending...',
    done: '✓ Your download has started, enjoy!',
    error: 'Please enter a valid email address.',
    failed: 'We could not save your email right now, but you can still download the PDF:',
    download: 'Download the PDF',
    note: 'No spam. Your email is only used to contact you about SEO.',
    privacy: 'Privacy Policy',
    privacyHref: '/en/privacy',
  } : {
    badge: 'ÜCRETSİZ PDF',
    title: dil.baslik,
    desc: `${dil.aciklama} ${L.bolum} bölümde ${L.madde} madde.`,
    placeholder: 'E-posta adresiniz',
    btn: 'PDF\'i Gönder →',
    sending: 'Gönderiliyor...',
    done: '✓ İndirme başladı, afiyet olsun!',
    error: 'Lütfen geçerli bir e-posta adresi girin.',
    failed: 'E-postanızı şu an kaydedemedik, ama PDF\'i yine de indirebilirsiniz:',
    download: 'PDF\'i indir',
    note: 'Spam yok. E-postanız yalnızca SEO konusunda size ulaşmak için kullanılır.',
    privacy: 'Gizlilik Politikası',
    privacyHref: '/gizlilik',
  }

  const indir = () => {
    const link = document.createElement('a')
    link.href = PDF_URL
    link.download = PDF_URL.split('/').pop()
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('error'); return }
    setStatus('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website, kaynak: router.asPath, liste: L.id }),
      })
      if (res.status === 400) { setStatus('error'); return }
      if (!res.ok) throw new Error('lead_failed')
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form: 'pdf_checklist', liste: L.id })
      setStatus('done')
      indir()
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className={__si.sMXhxmE} style={{ padding: compact ? '24px' : '36px', position: 'relative' }}>
      <div className={__si.seTv2K5} style={{ position: 'absolute', top: 0 }} />
      <div style={{ position: 'relative' }}>
        <div className={__si.sZtuPE5}>
          <span className={__si.szOBEH2}>📄</span>
          <span className={__si.sddcHZW}>{t.badge}</span>
        </div>
        <h3 className={__si.sEhrOyF} style={{ fontSize: compact ? '18px' : '24px' }}>{t.title}</h3>
        <p className={__si.sYXVM1v}>{t.desc}</p>

        {status === 'done' ? (
          <div className={__si.s3Mi1pp}>
            {t.done}
          </div>
        ) : (
          <form className={__si.srqgLcr} onSubmit={handleSubmit} style={{ position: 'relative' }}>
            <input className={__si.s9mVvve} type="text" name="website" value={website} onChange={e => setWebsite(e.target.value)}
              tabIndex={-1} autoComplete="off" aria-hidden="true"
              style={{ position: 'absolute' }} />
            <input className={__si.s1xgqdW}
              type="email"
              aria-label={t.placeholder}
              required
              value={email}
              onChange={e => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
              placeholder={t.placeholder}
              style={{ borderRadius: '8px', border: status === 'error' ? '1px solid #ef4444' : '1px solid #3a332a' }}
            />
            <button className={__si.sZVMGKs} type="submit" disabled={status === 'sending'} style={{ opacity: status === 'sending' ? 0.7 : 1 }}>
              {status === 'sending' ? t.sending : t.btn}
            </button>
          </form>
        )}
        {status === 'error' && <p className={__si.sq5a7ZF}>{t.error}</p>}
        {status === 'failed' && (
          <p className={__si.sfR8IEx}>
            {t.failed}{' '}
            <a className={__si.ssf8IK3} href={PDF_URL} download>{t.download}</a>
          </p>
        )}
        {status !== 'done' && (
          <p className={__si.smvEDx3}>
            {t.note}{' '}
            <Link className={__si.s9psWiE} href={t.privacyHref}>{t.privacy}</Link>
          </p>
        )}
      </div>
    </div>
  )
}
