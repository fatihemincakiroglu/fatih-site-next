import __si from '../styles/si/components/GscVakalar.module.css'
import { useState } from 'react'
import Link from 'next/link'
import { GSC_PROJELER, kisaSayi, artisMetni } from '../lib/gsc-vakalar'
import { SEKTOR_LISTE } from '../lib/sektor-liste'

const sektorAdi = (slug, isEn) => {
  const s = SEKTOR_LISTE.find(x => x.slug === slug)
  return s ? (isEn ? s.en.ad : s.tr.ad) : null
}
const donemMetni = (ay, isEn) => (isEn ? `last ${ay} months` : `son ${ay} ay`)

function Metrik({ etiket, deger, isEn, kismi }) {
  return (
    <div className={__si.shIaONG}>
      <div className={__si.sIqAL8A}>{etiket}</div>
      <div className={__si.ssPGgSJ}>
        {kisaSayi(deger[0], isEn)} <span className={__si.scKZmfP}>→</span> {kisaSayi(deger[1], isEn)}
      </div>
      {!kismi && <div className={__si.sLbS8s6}>{artisMetni(deger, isEn)}</div>}
    </div>
  )
}

export function GscVakaKart({ proje, isEn, sektorGoster = true }) {
  const [secili, setSecili] = useState(0)
  const no = GSC_PROJELER.indexOf(proje) + 1
  const g = proje.gorunumler[secili]
  const sektor = sektorAdi(proje.sektor, isEn)
  const yapilan = (isEn ? proje.ne_yapildi_en : proje.ne_yapildi_tr) || []
  const alt = isEn
    ? `Google Search Console performance chart, project ${no}, ${donemMetni(g.donem, true)}: clicks ${kisaSayi(g.tik[0], true)} to ${kisaSayi(g.tik[1], true)}, impressions ${kisaSayi(g.gos[0], true)} to ${kisaSayi(g.gos[1], true)}`
    : `Google Search Console performans grafiği, proje ${no}, ${donemMetni(g.donem, false)}: tıklama ${kisaSayi(g.tik[0], false)} → ${kisaSayi(g.tik[1], false)}, gösterim ${kisaSayi(g.gos[0], false)} → ${kisaSayi(g.gos[1], false)}`

  return (
    <article className={__si.sVlcxxL}>
      <div className={__si.s9fhrxh}>
        <h3 className={__si.slDxFqv}>
          {isEn ? `Project ${no}` : `Proje ${no}`}
          {sektorGoster && sektor && <span className={__si.sMkp8OO}>{sektor}</span>}
        </h3>
        {proje.gorunumler.length > 1 && (
          <div className={__si.sxr1Q0x} role="group" aria-label={isEn ? 'Date range' : 'Tarih aralığı'}>
            {proje.gorunumler.map((x, i) => (
              <button className={__si.s51d02I} key={i} type="button" aria-pressed={secili === i} onClick={() => setSecili(i)}
                style={{ borderRadius: '16px', border: secili === i ? '1px solid var(--orange)' : '1px solid #e5e5e5', background: secili === i ? 'var(--orange)' : '#fff', color: secili === i ? '#fff' : '#444' }}>
                {isEn ? `${x.donem} months` : `${x.donem} ay`}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={__si.suuz8on} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <Metrik etiket={isEn ? 'Clicks' : 'Tıklama'} deger={g.tik} isEn={isEn} kismi={g.kismi} />
        <Metrik etiket={isEn ? 'Impressions' : 'Gösterim'} deger={g.gos} isEn={isEn} kismi={g.kismi} />
      </div>

      <a className={__si.sCenQyp} href={g.gorsel} target="_blank" rel="noopener"
        aria-label={isEn ? 'Open full-size screenshot' : 'Ekran görüntüsünü tam boyutta aç'}>
        {/* Görseller zaten WebP ve küçük; next/image optimizasyon kotası harcamamak için düz img. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={__si.ssYtRnV} src={g.gorsel} alt={alt} width={g.w} height={g.h} loading="lazy" decoding="async" />
      </a>

      <p className={__si.sFahw7g}>
        {g.karsilastirma === 'yoy'
          ? (isEn
            ? `Google Search Console, ${donemMetni(g.donem, true)} vs. the same period last year.`
            : `Google Search Console, ${donemMetni(g.donem, false)} ile geçen yılın aynı dönemi karşılaştırması.`)
          : (isEn
            ? `Google Search Console, ${donemMetni(g.donem, true)} vs. previous ${g.donem} months.`
            : `Google Search Console, ${donemMetni(g.donem, false)} ile önceki ${g.donem} ay karşılaştırması.`)}
        {g.kismi && (isEn
          ? ' Part of the comparison period has no data, so no growth multiple is shown.'
          : ' Karşılaştırma döneminin bir kısmında veri yok; bu yüzden artış katı gösterilmiyor.')}
      </p>

      {yapilan.length > 0 && (
        <ul className={__si.saBmj9b}>
          {yapilan.map((m, i) => <li key={i}>{m}</li>)}
        </ul>
      )}
    </article>
  )
}

export function GscNotu({ isEn }) {
  return (
    <p className={__si.siyx8Hl}>
      {isEn
        ? 'Why do average CTR and position sometimes look worse? When impressions grow sharply, the site starts appearing for many new, lower-ranked queries. Those new impressions pull the averages down even while clicks rise. Clicks and impressions are the metrics that show growth.'
        : 'Ortalama TO ve konum neden bazen kötüleşmiş görünüyor? Gösterimler hızla artınca site, henüz alt sıralarda olduğu çok sayıda yeni sorguda da görünmeye başlar. Bu yeni gösterimler, tıklamalar artarken bile ortalamaları aşağı çeker. Büyümeyi asıl gösteren ölçüler tıklama ve gösterimdir.'}
    </p>
  )
}

// /vakalar için tüm projeler
export default function GscVakalar({ isEn }) {
  return (
    <section className={__si.sE3LmlA} id="search-console" aria-labelledby="gsc-baslik">
      <div className={__si.swj1Pn6}>
        <span className={__si.sS9otlT}>
          GOOGLE SEARCH CONSOLE
        </span>
        <h2 className={__si.sERZIeY} id="gsc-baslik">
          {isEn ? 'Real Results from Search Console' : "Search Console'dan Gerçek Sonuçlar"}
        </h2>
        <p className={__si.sD0pWBf}>
          {isEn
            ? 'Unedited Google Search Console screenshots from projects I work on. Client names are withheld for confidentiality; each card compares a period with the previous period or the same period last year.'
            : 'Çalıştığım projelerin düzenlenmemiş Google Search Console ekran görüntüleri. Gizlilik gereği müşteri adları paylaşılmıyor; her kart bir dönemi ya bir önceki dönemle ya da geçen yılın aynı dönemiyle karşılaştırıyor.'}
        </p>
        <div className={__si.sb358Uv}><GscNotu isEn={isEn} /></div>
        <div className={`gsc-izgara ${__si.sxzz4Rd}`} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          {GSC_PROJELER.map(p => <GscVakaKart key={p.id} proje={p} isEn={isEn} />)}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: '@media (max-width: 860px){.gsc-izgara{grid-template-columns:minmax(0,1fr)!important}}' }} />
    </section>
  )
}

// Sektör sayfaları için: yalnızca o sektöre atanmış projeler (yoksa hiçbir şey göstermez)
export function SektorGscVakalari({ projeler, isEn, sektorAd }) {
  if (!projeler?.length) return null
  return (
    <section className={__si.s5KnkZV} aria-labelledby="sektor-gsc">
      <h2 className={__si.spxZMk6} id="sektor-gsc">
        {isEn ? `Real results: ${sektorAd}` : `Gerçek sonuçlar: ${sektorAd}`}
      </h2>
      <p className={__si.s5uJIl2}>
        {isEn ? 'Google Search Console data from a project in this industry.' : 'Bu sektörden bir projenin Google Search Console verileri.'}
      </p>
      <div className={__si.sxzz4Rd} style={{ display: 'grid' }}>
        {projeler.map(p => <GscVakaKart key={p.id} proje={p} isEn={isEn} sektorGoster={false} />)}
      </div>
      <p className={__si.sxKep1q}>
        <Link className={__si.ssf8IK3} href={isEn ? '/en/case-studies#search-console' : '/vakalar#search-console'}>
          {isEn ? 'See all case studies →' : 'Tüm vaka çalışmaları →'}
        </Link>
      </p>
    </section>
  )
}
