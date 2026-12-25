import __si from '../styles/si/pages/iletisim.module.css'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState, useRef, useEffect } from 'react';

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [form, setForm] = useState({ isim: '', email: '', telefon: '', konu: '', mesaj: '', website: '' })
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [errorMsg, setErrorMsg] = useState('')
  const [konuOpen, setKonuOpen] = useState(false)
  const konuRef = useRef(null)

  useEffect(() => {
    const h = (e) => { if (konuRef.current && !konuRef.current.contains(e.target)) setKonuOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.isim || !form.email || !form.mesaj) {
      setStatus('error')
      setErrorMsg(isEn ? 'Please fill in your name, email and message.' : 'Lütfen ad, e-posta ve mesaj alanlarını doldurun.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus('error')
      setErrorMsg(isEn ? 'Please enter a valid email address.' : 'Lütfen geçerli bir e-posta adresi girin.')
      return
    }
    setStatus('sending')
    setErrorMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (res.status === 429) {
        setStatus('error')
        setErrorMsg(isEn ? 'You have sent several messages in a short time. Please wait a few minutes and try again.' : (data.error || 'Çok fazla mesaj gönderdiniz. Lütfen birkaç dakika sonra tekrar deneyin.'))
        return
      }
      if (!res.ok) throw new Error(data.error || 'Failed')
      setStatus('done')
      setForm({ isim: '', email: '', telefon: '', konu: '', mesaj: '', website: '' })
    } catch (err) {
      setStatus('error')
      setErrorMsg(isEn ? 'Something went wrong. Please try again or email info@fatihemincakiroglu.com directly.' : 'Bir şeyler ters gitti. Lütfen tekrar deneyin veya doğrudan info@fatihemincakiroglu.com adresine e-posta gönderin.')
    }
  }

  const t = {
    title: isEn ? 'Contact | Fatih Emin Çakıroğlu SEO Consultant' : 'İletişim | Fatih Emin Çakıroğlu SEO Danışmanı',
    badge: isEn ? 'CONTACT' : 'İLETİŞİM',
    h1: isEn ? 'Get in Touch' : 'İletişime Geçin',
    desc: isEn ? 'Book a free SEO discovery call or send a message.' : 'Ücretsiz SEO keşif görüşmesi için randevu alın veya mesaj gönderin.',
    breadcrumb: isEn ? ['Home', 'Contact'] : ['Ana Sayfa', 'İletişim'],
    form: {
      isim: isEn ? 'Full Name' : 'Ad Soyad',
      email: isEn ? 'Email Address' : 'E-posta Adresi',
      telefon: isEn ? 'Phone Number' : 'Telefon Numarası',
      konu: isEn ? 'Subject' : 'Konu',
      konuSecPlaceholder: isEn ? 'Select a topic' : 'Bir konu seçin',
      konuOptions: isEn
        ? ['SEO', 'GEO', 'Content', 'Performance', 'Backlink']
        : ['SEO', 'GEO', 'İçerik', 'Performans', 'Backlink'],
      konuIcons: ['🔍', '🤖', '✍️', '📈', '🔗'],
      mesaj: isEn ? 'Your Message' : 'Mesajınız',
      btn: isEn ? 'Send Message →' : 'Mesaj Gönder →',
    },
    info: [
      { label: isEn ? 'Email' : 'E-posta', val: 'info@fatihemincakiroglu.com', href: 'mailto:info@fatihemincakiroglu.com' },
      { label: isEn ? 'Location' : 'Konum', val: 'İstanbul, Türkiye' },
      { label: isEn ? 'Response Time' : 'Yanıt Süresi', val: isEn ? 'Within 24 hours' : '24 saat içinde' },
      { label: isEn ? 'Languages' : 'Diller', val: isEn ? 'Turkish, English' : 'Türkçe, İngilizce' },
    ],
    randevuTitle: isEn ? 'Or book a call' : 'Veya randevu alın',
    randevuDesc: isEn ? 'Free 30-minute discovery call.' : 'Ücretsiz 30 dakikalık keşif görüşmesi.',
    randevuBtn: isEn ? 'Book a Call →' : 'Randevu Al →',
  }
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={isEn ? "Get in touch to book a free SEO and GEO consulting session. Let's discover your website's organic growth potential and plan the next steps together." : 'Ücretsiz SEO ve GEO danışmanlığı görüşmesi için benimle iletişime geçin. Randevu alın, sitenizin büyüme potansiyelini birlikte değerlendirelim.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/contact' : 'https://fatihemincakiroglu.com/iletisim'} />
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
        <div className={__si.s2v0pue} style={{ display: 'grid', gridTemplateColumns: '1fr 360px' }}>
          <div className={__si.sDUfmfC}>
            {status === 'done' ? (
              <div className={__si.sdZt8Po} role="status">
                {isEn ? '✓ Thank you! Your message has been sent. We will get back to you within 24 hours.' : '✓ Teşekkürler! Mesajınız gönderildi, 24 saat içinde size dönüş yapacağız.'}
              </div>
            ) : (
              <form className={__si.sidu2wp} onSubmit={handleSubmit} autoComplete="off" data-lpignore="true">
                {/* autoComplete="off" + suppressHydrationWarning: Chrome bazen sayfa yenilendiğinde
                    daha önce forma yazılan metinleri otomatik geri yüklüyor. Bu, React'ın "boş"
                    olarak render ettiği input ile tarayıcının geri yüklediği metin arasında uyuşmazlığa
                    (hydration mismatch) yol açıp formu tıklanamaz hale getirebiliyordu. Bu satırlar
                    hem geri yüklemeyi engelliyor hem de olası bir uyuşmazlıkta React'ın çökmesini önlüyor. */}
                <input className={__si.s9mVvve} type="text" name="website" value={form.website} onChange={e => setForm({...form, website: e.target.value})}
                  autoComplete="off" tabIndex={-1} suppressHydrationWarning
                  style={{ position: 'absolute' }} aria-hidden="true" />
                {[{id:'isim',label:t.form.isim,type:'text'},{id:'email',label:t.form.email,type:'email'},{id:'telefon',label:t.form.telefon,type:'tel'}].map(f => (
                  <div key={f.id}>
                    <label className={__si.sThKOV3} htmlFor={`iletisim-${f.id}`}>{f.label}{(f.id === 'isim' || f.id === 'email') && <span className={__si.s4TW1EX} aria-hidden="true"> *</span>}</label>
                    <input className={__si.sWqjIzt} id={`iletisim-${f.id}`} type={f.type} name={f.id}
                      autoComplete={f.id === 'isim' ? 'name' : f.id === 'email' ? 'email' : 'tel'} value={form[f.id]} onChange={e => setForm({...form, [f.id]: e.target.value})}
                      required={f.id === 'isim' || f.id === 'email'} aria-invalid={status === 'error' && !form[f.id] && (f.id === 'isim' || f.id === 'email') ? true : undefined} suppressHydrationWarning />
                  </div>
                ))}
                <div ref={konuRef} style={{ position: 'relative' }}>
                  <span className={__si.sThKOV3} id="iletisim-konu-etiket">{t.form.konu}</span>
                  {/* Gizli input: form validasyonu ve olası tarayıcı otomasyonları için gerçek değeri tutar */}
                  <input type="hidden" name="konu" value={form.konu} />
                  <button className={__si.sMm6Vnx} type="button" onClick={() => setKonuOpen(o => !o)}
                    aria-haspopup="listbox" aria-expanded={konuOpen} aria-labelledby="iletisim-konu-etiket iletisim-konu-deger"
                    onKeyDown={e => { if (e.key === 'Escape') setKonuOpen(false) }}
                    style={{ borderRadius: '8px', border: konuOpen ? '1px solid var(--orange)' : '1px solid #eee', color: form.konu ? '#111' : '#999', boxShadow: konuOpen ? '0 0 0 3px rgba(232,86,10,0.1)' : 'none' }}>
                    <span className={__si.syo365Y}>
                      {form.konu && <span className={__si.spCi6xC}>{t.form.konuIcons[t.form.konuOptions.indexOf(form.konu)]}</span>}
                      <span id="iletisim-konu-deger">{form.konu || t.form.konuSecPlaceholder}</span>
                    </span>
                    <span className={__si.sQppII9} style={{ transform: konuOpen ? 'rotate(180deg)' : 'none' }}>▾</span>
                  </button>
                  {konuOpen && (
                    <div className={__si.sIbJ6wX} role="listbox" aria-labelledby="iletisim-konu-etiket" onKeyDown={e => { if (e.key === 'Escape') setKonuOpen(false) }} style={{ position: 'absolute', top: 'calc(100% + 8px)' }}>
                      <button className={__si.sQ3ub1L} type="button" role="option" aria-selected={form.konu === ''} onClick={() => { setForm({...form, konu: ''}); setKonuOpen(false) }}
                        style={{ background: form.konu === '' ? '#faf9f7' : 'transparent' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#faf9f7'}
                        onMouseLeave={e => e.currentTarget.style.background = form.konu === '' ? '#faf9f7' : 'transparent'}>
                        {t.form.konuSecPlaceholder}
                      </button>
                      {t.form.konuOptions.map((opt, i) => (
                        <button className={__si.sgIZx3d} key={opt} type="button" role="option" aria-selected={form.konu === opt} onClick={() => { setForm({...form, konu: opt}); setKonuOpen(false) }}
                          style={{ background: form.konu === opt ? '#fdf1ea' : 'transparent', borderBottom: i < t.form.konuOptions.length - 1 ? '1px solid #f5f3ef' : 'none', color: form.konu === opt ? 'var(--orange)' : '#333', fontWeight: form.konu === opt ? 700 : 500 }}
                          onMouseEnter={e => { if (form.konu !== opt) e.currentTarget.style.background = '#faf9f7' }}
                          onMouseLeave={e => { if (form.konu !== opt) e.currentTarget.style.background = 'transparent' }}>
                          <span className={__si.sfaToIf}>{t.form.konuIcons[i]}</span>
                          {opt}
                          {form.konu === opt && <span className={__si.sS7I68Y}>✓</span>}
                        </button>
                      ))}
                    </div>
                  )}
                  <style jsx>{`
                    @keyframes konuDropIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
                  `}</style>
                </div>
                <div>
                  <label className={__si.sThKOV3} htmlFor="iletisim-mesaj">{t.form.mesaj}<span className={__si.s4TW1EX} aria-hidden="true"> *</span></label>
                  <textarea className={__si.s3sthif} id="iletisim-mesaj" rows={5} name="mesaj" value={form.mesaj} onChange={e => setForm({...form, mesaj: e.target.value})}
                    required autoComplete="off" suppressHydrationWarning />
                </div>
                {status === 'error' && (
                  <div className={__si.s0BDC3W} role="alert">
                    {errorMsg}
                  </div>
                )}
                <button className={__si.smxNSDk} type="submit" disabled={status === 'sending'}
                  style={{ cursor: status === 'sending' ? 'not-allowed' : 'pointer', opacity: status === 'sending' ? 0.7 : 1 }}>
                  {status === 'sending' ? (isEn ? 'Sending...' : 'Gönderiliyor...') : t.form.btn}
                </button>
              </form>
            )}
          </div>
          <div className={__si.sidu2wp}>
            <div className={__si.sVmU61V}>
              {t.info.map((item, i) => (
                <div key={i} style={{ marginBottom: i < t.info.length-1 ? '16px' : 0, paddingBottom: i < t.info.length-1 ? '16px' : 0, borderBottom: i < t.info.length-1 ? '1px solid #f0f0f0' : 'none' }}>
                  <div className={__si.s3rPU8m}>{item.label}</div>
                  <div className={__si.sKlryli}>{item.href ? <a className={__si.s4TW1EX} href={item.href}>{item.val}</a> : item.val}</div>
                </div>
              ))}
            </div>
            <div className={__si.sU1EUcf}>
              <h3 className={__si.syDwoik}>{t.randevuTitle}</h3>
              <p className={__si.s5WEXa4}>{t.randevuDesc}</p>
              <Link className={__si.sim9EWp} href={isEn?'/en/book-a-call':'/randevu'}>{t.randevuBtn}</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
