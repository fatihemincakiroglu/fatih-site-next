import __si from '../styles/si/components/IcerikBlok.module.css'
// Blog yazıları ve rehberler için ortak içerik blokları (paragraf, h3, liste,
// kontrol listesi, alıntı, tablo, kod) ve satır içi link/kalın biçimlendirme.
// Markdown karşılığı: lib/blog-markdown.js
import Link from 'next/link'

// ─────────────────────────────────────────────────────────────
// Paragraf içi biçimlendirme (yalnızca iki kalıp):
//   [metin](/url)  → link. "/" ile başlayan iç linkler Next Link olur
//                    (nofollow yok, aynı sekme); dış linkler yeni sekme + nofollow.
//   **metin**      → kalın
// Mevcut yazılarda bu kalıplar geçmediği için eski içerik etkilenmez.
// ─────────────────────────────────────────────────────────────
const INLINE_RE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g

const inlineLinkStyle = { color: 'var(--orange)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }

export function renderInline(text) {
  if (typeof text !== 'string' || (!text.includes('](') && !text.includes('**'))) return text
  const parts = []
  let last = 0
  let m
  INLINE_RE.lastIndex = 0
  while ((m = INLINE_RE.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const key = `i${m.index}`
    if (m[1] !== undefined) {
      const url = m[2]
      parts.push(url.startsWith('#')
        ? <a key={key} href={url} style={inlineLinkStyle}>{m[1]}</a>
        : url.startsWith('/')
        ? <Link key={key} href={url} style={inlineLinkStyle}>{m[1]}</Link>
        : <a key={key} href={url} target="_blank" rel="nofollow noopener noreferrer" style={inlineLinkStyle}>{m[1]}</a>)
    } else {
      parts.push(<strong className={__si.shTsc7G} key={key}>{m[3]}</strong>)
    }
    last = INLINE_RE.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

// ─────────────────────────────────────────────────────────────
// Paragraf blokları: paragraflar dizisindeki her öğe ya düz metin (string)
// ya da aşağıdaki tiplerden biridir. Eski yazılar yalnızca string kullanır.
//   { alt: '...' }                         → h3 alt başlık
//   { liste: ['...', ...] }                → madde listesi
//   { kontrol: ['...', ...] }              → kontrol listesi (☐)
//   { alinti: '...' }                      → vurgulu alıntı satırı
//   { tablo: { basliklar, satirlar, sag } } → tablo (sag: sağa hizalı sütunlar)
//   { kod: '...' }                         → kod bloğu (robots.txt, llms.txt örnekleri)
// Görsel bloklar (resim dosyası gerektirmez, CSS ile çizilir, mobilde alt alta dizilir):
//   { akis: { baslik?, adimlar: ['...' | {baslik, metin}] } }        → numaralı süreç/akış şeması
//   { kartlar: [{ ikon?, baslik, metin }] }                          → bilgi kartları ızgarası
//   { karsilastir: { sol: {baslik, maddeler, tur}, sag: {...} } }    → yan yana karşılaştırma (tur: 'iyi' | 'kotu' | 'notr')
//   { agac: { kok, dallar: [{ ad, alt?: ['...'] }] } }               → hiyerarşi / site yapısı şeması
//   { cubuk: { baslik, birim?, veriler: [{etiket, deger}], not } }  → yatay çubuk grafik (not: kaynak veya "temsili" açıklaması)
//   { kutu: { tur: 'ipucu' | 'uyari' | 'not', baslik?, metin } }     → vurgulu bilgi kutusu
// ─────────────────────────────────────────────────────────────
const TURUNCU = 'var(--orange)'
const KUTU_RENK = {
  ipucu: { renk: '#15803d', bg: '#f0fdf4', kenar: '#bbf7d0', ikon: '💡' },
  uyari: { renk: '#b45309', bg: '#fffbeb', kenar: '#fde68a', ikon: '⚠️' },
  not: { renk: '#1d4ed8', bg: '#eff6ff', kenar: '#bfdbfe', ikon: 'ℹ️' },
}
const KARS_RENK = {
  iyi: { renk: '#15803d', bg: '#f0fdf4', kenar: '#bbf7d0', isaret: '✓' },
  kotu: { renk: '#b91c1c', bg: '#fef2f2', kenar: '#fecaca', isaret: '✗' },
  notr: { renk: '#374151', bg: '#faf9f7', kenar: '#eee', isaret: '•' },
}
const sekilBaslik = { fontSize: '13px', fontWeight: 800, color: '#111', textTransform: 'uppercase', letterSpacing: '.6px', margin: '0 0 12px' }

export function renderBlok(p, key, isMobile, mb) {
  const metin = { color: '#555', fontSize: '15px', lineHeight: isMobile ? 1.8 : 1.85, marginBottom: mb }
  if (typeof p === 'string') return <p key={key} style={metin}>{renderInline(p)}</p>
  if (p.akis) {
    const { baslik, adimlar } = p.akis
    return (
      <figure className={__si.sQO4vWH} key={key} style={{ margin: `4px 0 ${mb === '0' ? '0' : '18px'}` }}>
        {baslik && <figcaption style={sekilBaslik}>{renderInline(baslik)}</figcaption>}
        <ol className={__si.smbuHyG} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
          {adimlar.map((a, i) => {
            const ad = typeof a === 'string' ? a : a.baslik
            const ac = typeof a === 'string' ? null : a.metin
            return (
              <li className={__si.soQPGTp} key={i} style={{ position: 'relative', borderTop: `3px solid ${TURUNCU}` }}>
                <span className={__si.sfJPKMk} aria-hidden="true" style={{ background: TURUNCU }}>{i + 1}</span>
                <div className={__si.sUvjkOI}>{renderInline(ad)}</div>
                {ac && <div className={__si.sbhPvjL}>{renderInline(ac)}</div>}
                {i < adimlar.length - 1 && <span className={__si.srKzQ5l} aria-hidden="true" style={{ position: 'absolute', top: '50%' }}>▸</span>}
              </li>
            )
          })}
        </ol>
      </figure>
    )
  }
  // Künye: etiket/değer satırları (ör. ajans künyesi). { kunye: { baslik, satirlar: [[etiket, deger], ...] } }
  if (p.kunye) {
    const { baslik, satirlar } = p.kunye
    return (
      <figure className={__si.smvbv9y} key={key} style={{ margin: `4px 0 ${mb === '0' ? '0' : '18px'}`, padding: isMobile ? '14px' : '16px 18px' }}>
        {baslik && <figcaption style={sekilBaslik}>{renderInline(baslik)}</figcaption>}
        <dl className={__si.sKgyoNQ} style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'minmax(0, 170px) minmax(0, 1fr)', gap: isMobile ? '2px 0' : '8px 16px' }}>
          {satirlar.map(([et, de], i) => [
            <dt className={__si.sZvmhPn} key={`t${i}`} style={{ marginTop: isMobile && i ? '8px' : 0 }}>{renderInline(et)}</dt>,
            <dd className={__si.sb2vPdO} key={`d${i}`}>{renderInline(de)}</dd>,
          ])}
        </dl>
      </figure>
    )
  }
  if (p.kartlar) return (
    <div className={__si.sHmiQOe} key={key} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', margin: `4px 0 ${mb === '0' ? '0' : '18px'}` }}>
      {p.kartlar.map((k, i) => (
        <div className={__si.sJLCPOw} key={i}>
          {k.ikon && <div className={__si.sgpDg6y} aria-hidden="true">{k.ikon}</div>}
          <div className={__si.s2buCdI}>{renderInline(k.baslik)}</div>
          <div className={__si.sTvM6XI}>{renderInline(k.metin)}</div>
        </div>
      ))}
    </div>
  )
  if (p.karsilastir) {
    const taraf = (t, i) => {
      const r = KARS_RENK[t.tur] || KARS_RENK.notr
      return (
        <div className={__si.scWn5Ob} key={i} style={{ background: r.bg, border: `1px solid ${r.kenar}`, borderRadius: '12px' }}>
          <div className={__si.s8vtW27} style={{ color: r.renk }}>{renderInline(t.baslik)}</div>
          <ul className={__si.sVR22wT}>
            {t.maddeler.map((m, j) => (
              <li className={__si.sETY4zL} key={j}>
                <span className={__si.sWoIxNK} aria-hidden="true" style={{ color: r.renk }}>{r.isaret}</span><span>{renderInline(m)}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    }
    return (
      <div className={__si.sHmiQOe} key={key} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', margin: `4px 0 ${mb === '0' ? '0' : '18px'}` }}>
        {[p.karsilastir.sol, p.karsilastir.sag].map(taraf)}
      </div>
    )
  }
  if (p.agac) {
    const { kok, dallar } = p.agac
    return (
      <figure className={__si.sQO4vWH} key={key} style={{ margin: `4px 0 ${mb === '0' ? '0' : '18px'}` }}>
        <div className={__si.svUhVWE}>{renderInline(kok)}</div>
        <ul className={__si.s1KiJjx} style={{ borderLeft: `2px solid ${TURUNCU}` }}>
          {dallar.map((d, i) => (
            <li className={__si.smkEezj} key={i} style={{ position: 'relative' }}>
              <span className={__si.s2hwVW2} aria-hidden="true" style={{ position: 'absolute', top: '14px', borderTop: `2px solid ${TURUNCU}` }} />
              <div className={__si.sY01ePw}>{renderInline(d.ad)}</div>
              {d.alt?.length > 0 && (
                <ul className={__si.s97jm2Q}>
                  {d.alt.map((a, j) => <li className={__si.s9diLtT} key={j}>{renderInline(a)}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </figure>
    )
  }
  if (p.cubuk) {
    const { baslik, birim = '', veriler, not } = p.cubuk
    const enBuyuk = Math.max(...veriler.map(v => Number(v.deger) || 0), 1)
    return (
      <figure className={__si.sA2Z68c} key={key} style={{ margin: `4px 0 ${mb === '0' ? '0' : '18px'}` }}>
        {baslik && <figcaption style={sekilBaslik}>{renderInline(baslik)}</figcaption>}
        <div className={__si.s8XABw8} style={{ display: 'grid' }}>
          {veriler.map((v, i) => (
            <div className={__si.sEEOSFI} key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(90px, 34%) 1fr' }}>
              <div className={__si.sRxe1DE}>{renderInline(v.etiket)}</div>
              <div className={__si.sm5LSaO}>
                <div className={__si.sPIiuRn} style={{ width: `${Math.max(2, (Number(v.deger) / enBuyuk) * 100)}%`, background: TURUNCU, opacity: 0.55 + 0.45 * (Number(v.deger) / enBuyuk) }} />
                <span className={__si.sxQRbZz}>{v.deger}{birim}</span>
              </div>
            </div>
          ))}
        </div>
        {not && <p className={__si.shJMww4}>{renderInline(not)}</p>}
      </figure>
    )
  }
  if (p.kutu) {
    const r = KUTU_RENK[p.kutu.tur] || KUTU_RENK.not
    return (
      <aside className={__si.s0pSOM1} key={key} style={{ background: r.bg, border: `1px solid ${r.kenar}`, borderRadius: '12px', margin: `4px 0 ${mb === '0' ? '0' : '18px'}` }}>
        <span className={__si.sxHRzjk} aria-hidden="true">{r.ikon}</span>
        <div className={__si.sMxKmbZ}>
          {p.kutu.baslik && <div className={__si.s9Se60a} style={{ color: r.renk }}>{renderInline(p.kutu.baslik)}</div>}
          <div className={__si.sjMskI1}>{renderInline(p.kutu.metin)}</div>
        </div>
      </aside>
    )
  }
  if (p.alt) return (
    <h3 className={__si.sg1gLDO} key={key} style={{ fontSize: isMobile ? '16px' : '17px', margin: `10px 0 ${mb === '0' ? '0' : '10px'}` }}>{renderInline(p.alt)}</h3>
  )
  if (p.liste || p.kontrol) {
    const kontrol = !!p.kontrol
    return (
      <ul className={__si.scxMKvf} key={key} style={{ margin: `0 0 ${mb}` }}>
        {(p.liste || p.kontrol).map((li, j) => (
          <li key={j} style={{ ...metin, marginBottom: '6px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            {kontrol
              ? <span className={__si.sZ16ON4} aria-hidden="true" />
              : <span className={__si.sn11WIa} aria-hidden="true" />}
            <span>{renderInline(li)}</span>
          </li>
        ))}
      </ul>
    )
  }
  if (p.alinti) return (
    <p key={key} style={{ ...metin, color: '#222', fontWeight: 600, borderLeft: '3px solid var(--orange)', background: '#faf9f7', padding: '10px 16px', borderRadius: '0 8px 8px 0' }}>{renderInline(p.alinti)}</p>
  )
  if (p.kod) return (
    <pre className={__si.sEx3QPK} key={key} style={{ margin: `0 0 ${mb}` }}><code>{p.kod}</code></pre>
  )
  if (p.tablo) {
    const { basliklar, satirlar, sag = [] } = p.tablo
    const hucre = (i) => ({ padding: '10px 14px', textAlign: sag.includes(i) ? 'right' : 'left', borderBottom: '1px solid #eee', fontSize: '14px' })
    return (
      <div className={__si.s5hELWM} key={key} style={{ marginBottom: mb }}>
        <table className={__si.si75Yp0}>
          <thead>
            <tr className={__si.syWYwmZ}>
              {basliklar.map((h, i) => <th key={i} style={{ ...hucre(i), color: '#111', fontWeight: 700 }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {satirlar.map((r, ri) => (
              <tr key={ri}>{r.map((c, i) => <td key={i} style={{ ...hucre(i), color: '#555' }}>{renderInline(c)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return null
}

