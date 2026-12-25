import __si from '../styles/si/components/AjansOneriFormu.module.css'
import { useState } from 'react'
import Link from 'next/link'

// "Listeye eklenmesini önerdiğiniz bir ajans var mı?" formu (ajans listeleri).
// Öneriler /api/ajans-oneri üzerinden e-postayla gelir, sitede otomatik yayımlanmaz.
export default function AjansOneriFormu({ isEn = false, isMobile = false, sayfa = '' }) {
  const [f, setF] = useState({ ajans: '', siteUrl: '', neden: '', email: '', iliski: '', website: '' })
  const [durum, setDurum] = useState('bos') // bos | gonderiliyor | tamam | hata
  const t = isEn ? {
    baslik: 'Know an agency that should be on this list?',
    aciklama: 'Suggestions are reviewed by hand at the monthly update. Agencies are only added after their own website has been checked. Suggesting your own agency is fine, just say so.',
    ajans: 'Agency name', site: 'Website (https://...)', neden: 'Why should it be on the list? (services, sectors, region)', email: 'Your email (optional, for follow-up questions)',
    iliski: 'Your relationship with the agency', iliskiler: [['', 'Select'], ['musteri', 'Client'], ['calisan', 'Employee or owner'], ['diger', 'No relationship']],
    gonder: 'Send suggestion', gonderiliyor: 'Sending...', tamam: '✓ Thank you. Your suggestion has been received and will be reviewed at the next update.',
    hata: 'The suggestion could not be sent. Please check the fields or write via the', iletisim: 'contact page', iletisimHref: '/en/contact',
    not: 'Suggestions are not published automatically and there is no paid placement.', gizlilik: 'Privacy Policy', gizlilikHref: '/en/privacy',
  } : {
    baslik: 'Listeye eklenmesini önerdiğiniz bir ajans var mı?',
    aciklama: 'Öneriler aylık güncellemede tek tek incelenir. Bir ajans, yalnızca kendi web sitesi kontrol edildikten sonra listeye alınır. Kendi ajansınızı önermeniz de mümkün; lütfen bunu belirtin.',
    ajans: 'Ajans adı', site: 'Web sitesi (https://...)', neden: 'Neden listede olmalı? (hizmetler, sektörler, bölge)', email: 'E-posta adresiniz (isteğe bağlı, soru sormamız için)',
    iliski: 'Ajansla ilişkiniz', iliskiler: [['', 'Seçin'], ['musteri', 'Müşterisiyim'], ['calisan', 'Çalışanı veya sahibiyim'], ['diger', 'İlişkim yok']],
    gonder: 'Öneriyi gönder', gonderiliyor: 'Gönderiliyor...', tamam: '✓ Teşekkürler. Öneriniz alındı, bir sonraki güncellemede incelenecek.',
    hata: 'Öneri gönderilemedi. Alanları kontrol edin ya da', iletisim: 'iletişim sayfasından', iletisimHref: '/iletisim',
    not: 'Öneriler otomatik yayımlanmaz, ücretli listeleme yoktur.', gizlilik: 'Gizlilik Politikası', gizlilikHref: '/gizlilik',
  }
  const degis = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const gonder = async (e) => {
    e.preventDefault()
    if (f.ajans.trim().length < 2) { setDurum('hata'); return }
    setDurum('gonderiliyor')
    try {
      const r = await fetch('/api/ajans-oneri', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, sayfa }) })
      setDurum(r.ok ? 'tamam' : 'hata')
    } catch { setDurum('hata') }
  }
  const girdi = { width: '100%', padding: '11px 12px', border: '1px solid #e5e0da', borderRadius: '10px', fontSize: '14px', fontFamily: 'inherit', background: '#fff', boxSizing: 'border-box' }
  return (
    <section className={__si.sCfg033} aria-labelledby="ajans-oneri-baslik" style={{ padding: isMobile ? '18px' : '24px 26px' }}>
      <h2 className={__si.soyggyr} id="ajans-oneri-baslik" style={{ fontSize: isMobile ? '18px' : '20px' }}>{t.baslik}</h2>
      <p className={__si.s322l5k}>{t.aciklama}</p>
      {durum === 'tamam' ? (
        <p className={__si.s6tN401} role="status">{t.tamam}</p>
      ) : (
        <form className={__si.sHmiQOe} onSubmit={gonder} style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))' }}>
          <input aria-label={t.ajans} placeholder={t.ajans} value={f.ajans} onChange={degis('ajans')} required maxLength={120} style={girdi} />
          <input aria-label={t.site} placeholder={t.site} value={f.siteUrl} onChange={degis('siteUrl')} type="url" maxLength={300} style={girdi} />
          <textarea aria-label={t.neden} placeholder={t.neden} value={f.neden} onChange={degis('neden')} rows={3} maxLength={1500} style={{ ...girdi, gridColumn: '1 / -1', resize: 'vertical' }} />
          <input aria-label={t.email} placeholder={t.email} value={f.email} onChange={degis('email')} type="email" maxLength={254} style={girdi} />
          <select aria-label={t.iliski} value={f.iliski} onChange={degis('iliski')} style={girdi}>
            {t.iliskiler.map(([v, l]) => <option key={v} value={v}>{v ? l : `${t.iliski}: ${l}`}</option>)}
          </select>
          <input className={__si.sI8UGvB} tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={degis('website')} style={{ position: 'absolute' }} />
          <div className={__si.s4q7HE7}>
            <button className={__si.smDVxqB} type="submit" disabled={durum === 'gonderiliyor'}>
              {durum === 'gonderiliyor' ? t.gonderiliyor : t.gonder}
            </button>
            <span className={__si.s0vdF6G}>{t.not} <Link className={__si.skA91VY} href={t.gizlilikHref}>{t.gizlilik}</Link></span>
          </div>
          {durum === 'hata' && (
            <p className={__si.s1cYH8C} role="alert">{t.hata} <Link className={__si.sAbyGIx} href={t.iletisimHref}>{t.iletisim}</Link>{isEn ? '.' : ' yazın.'}</p>
          )}
        </form>
      )}
    </section>
  )
}
