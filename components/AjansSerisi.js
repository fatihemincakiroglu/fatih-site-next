import __si from '../styles/si/components/AjansSerisi.module.css'
import { enYol } from '../lib/en-sluglar'
import Link from 'next/link'

// "Türkiye'nin en iyi ajansları" serisi: önceki/sonraki yazı ve serinin tamamı.
// Yeni bir ajans listesi eklendiğinde buraya da ekleyin (sıra = okuma sırası).
export const AJANS_SERISI = [
  { slug: 'turkiye-en-iyi-10-seo-ajansi-2026', tr: 'En İyi 10 SEO Ajansı', en: 'Best 10 SEO Agencies' },
  { slug: 'turkiye-en-iyi-15-seo-ajansi-2026', tr: 'En İyi 15 SEO Ajansı', en: 'Best 15 SEO Agencies' },
  { slug: 'turkiye-en-iyi-10-geo-ajansi-2026', tr: 'En İyi 10 GEO Ajansı', en: 'Best 10 GEO Agencies' },
  { slug: 'turkiye-en-iyi-15-geo-ajansi-2026', tr: 'En İyi 15 GEO Ajansı', en: 'Best 15 GEO Agencies' },
  { slug: 'turkiye-en-iyi-10-dijital-pazarlama-ajansi-2026', tr: 'En İyi 10 Dijital Pazarlama Ajansı', en: 'Best 10 Digital Marketing Agencies' },
  { slug: 'turkiye-en-iyi-15-dijital-pazarlama-ajansi-2026', tr: 'En İyi 15 Dijital Pazarlama Ajansı', en: 'Best 15 Digital Marketing Agencies' },
  { slug: 'turkiye-en-iyi-10-sosyal-medya-ajansi-2026', tr: 'En İyi 10 Sosyal Medya Ajansı', en: 'Best 10 Social Media Agencies' },
  { slug: 'turkiye-en-iyi-15-sosyal-medya-ajansi-2026', tr: 'En İyi 15 Sosyal Medya Ajansı', en: 'Best 15 Social Media Agencies' },
  { slug: 'turkiye-en-iyi-10-e-ticaret-ajansi-2026', tr: 'En İyi 10 E-ticaret Ajansı', en: 'Best 10 E-commerce Agencies' },
  { slug: 'turkiye-en-iyi-10-google-ads-ajansi-2026', tr: 'En İyi 10 Google Ads Ajansı', en: 'Best 10 Google Ads Agencies' },
  { slug: 'turkiye-en-iyi-10-web-tasarim-ajansi-2026', tr: 'En İyi 10 Web Tasarım Ajansı', en: 'Best 10 Web Design Agencies' },
]

export default function AjansSerisi({ slug, isEn = false }) {
  const i = AJANS_SERISI.findIndex(x => x.slug === slug)
  if (i < 0) return null
  const yol = (s) => (isEn ? enYol(s) : `/${s}`)
  const ad = (x) => (isEn ? x.en : x.tr)
  const onceki = AJANS_SERISI[(i - 1 + AJANS_SERISI.length) % AJANS_SERISI.length]
  const sonraki = AJANS_SERISI[(i + 1) % AJANS_SERISI.length]
  const ok = { flex: '1 1 220px', display: 'block', padding: '14px 16px', borderRadius: '12px', border: '1px solid #eee', background: '#fff', textDecoration: 'none' }
  return (
    <nav className={__si.srx2sY8} aria-label={isEn ? 'Agency list series' : 'Ajans listeleri serisi'}>
      <div className={__si.s29MIGi}>
        {isEn ? `Series · Turkey's best agencies (${i + 1}/${AJANS_SERISI.length})` : `Seri · Türkiye'nin en iyi ajansları (${i + 1}/${AJANS_SERISI.length})`}
      </div>
      <div className={__si.ssHbTQ5}>
        <Link href={yol(onceki.slug)} rel="prev" style={ok}>
          <div className={__si.sI22faX}>{isEn ? '← Previous list' : '← Önceki liste'}</div>
          <div className={__si.s62jFp7}>{ad(onceki)}</div>
        </Link>
        <Link href={yol(sonraki.slug)} rel="next" style={{ ...ok, textAlign: 'right' }}>
          <div className={__si.sI22faX}>{isEn ? 'Next list →' : 'Sonraki liste →'}</div>
          <div className={__si.s62jFp7}>{ad(sonraki)}</div>
        </Link>
      </div>
      <div className={__si.sOz7UQ3}>
        {AJANS_SERISI.map((x, j) => j === i ? (
          <span className={__si.sOCcZj5} key={x.slug} aria-current="page">{ad(x)}</span>
        ) : (
          <Link className={__si.s1LlSoa} key={x.slug} href={yol(x.slug)}>{ad(x)}</Link>
        ))}
      </div>
    </nav>
  )
}
