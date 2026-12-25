import __si from '../styles/si/components/IlgiliRehberler.module.css'
import { enYol } from '../lib/en-sluglar'
import Link from 'next/link'
import Image from 'next/image'
import { getRehberKapak } from '../lib/ilgili-icerik'
import { REHBER_LISTE } from '../lib/rehber-liste'

// Hizmet sayfaları, pillar rehberler ve blog yazılarının sonunda gösterilen
// "İlgili rehberler" kutusu. Bağlantı metni rehberin başlığıdır (anahtar kelimeli).
//
//   <IlgiliRehberler sluglar={['yerel-seo', 'schema-yapisal-veri']} isEn={isEn} />
export default function IlgiliRehberler({ sluglar = [], isEn = false, baslik, koyu = false, stil = {} }) {
  const liste = sluglar.map(s => REHBER_LISTE.find(r => r.slug === s)).filter(Boolean)
  if (!liste.length) return null
  return (
    <section aria-label={isEn ? 'Related guides' : 'İlgili rehberler'} style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: '0 16px', ...stil }}>
      <h2 className={__si.sUYr4nC} style={{ color: koyu ? '#fff' : '#111' }}>
        {baslik || (isEn ? 'Related guides' : 'İlgili rehberler')}
      </h2>
      <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {liste.map(r => {
          const l = isEn ? r.en : r.tr
          return (
            <Link className={__si.sEkVmAT} key={r.slug} href={isEn ? enYol(r.slug) : `/${r.slug}`}
              style={{ borderRadius: '12px', border: koyu ? '1px solid #2a2a2a' : '1px solid #eee', background: koyu ? '#161616' : '#fff' }}>
              <div className={__si.s4xLiU5} style={{ position: 'relative', background: koyu ? '#222' : '#f3f3f3' }}>
                <Image src={getRehberKapak(r.slug, isEn)} alt={l.baslik} fill sizes="(max-width: 768px) 100vw, 320px" style={{ objectFit: 'cover' }} />
              </div>
              <div className={__si.s7ckxfZ}>
                <div className={__si.s14nrpx} style={{ color: koyu ? '#fff' : '#111' }}>{l.baslik}</div>
                <div className={__si.sXJrQbj} style={{ color: koyu ? '#aaa' : '#666' }}>{l.ozet}</div>
                <span className={__si.ssueTvi}>{isEn ? 'Read the guide →' : 'Rehberi oku →'}</span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
