import __si from '../styles/si/components/YaziKartlari.module.css'
import Link from 'next/link'
import Image from 'next/image'

// Görselli yazı kartları. Veri getStaticProps'ta lib/yazi-kart.js ile hazırlanır.
//   <YaziKartlari kartlar={yazilar} baslik="..." aciklama="..." isEn={isEn} />
export default function YaziKartlari({ kartlar = [], baslik, aciklama, isEn = false, stil = {} }) {
  if (!kartlar.length) return null
  return (
    <section style={{ maxWidth: '920px', margin: '0 auto', padding: '24px 16px 8px', ...stil }}>
      {baslik && (
        <h2 className={__si.s0a0eCH} style={{ marginBottom: aciklama ? '6px' : '14px' }}>{baslik}</h2>
      )}
      {aciklama && <p className={__si.sH2Q9M5}>{aciklama}</p>}
      <div className={__si.sFx2w6u} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {kartlar.map(k => (
          <Link className={__si.sahxEM5} key={k.slug} href={k.href}>
            {k.kapak && (
              <div className={__si.sFSFSad} style={{ position: 'relative' }}>
                <Image src={k.kapak} alt={k.baslik} fill sizes="(max-width: 768px) 100vw, 300px" style={{ objectFit: 'cover' }} />
              </div>
            )}
            <div className={__si.smdvU5l}>
              <div className={__si.sHX4CGW}>{k.baslik}</div>
              {k.ozet && <div className={__si.srumOx6}>{k.ozet}</div>}
              <span className={__si.ssueTvi}>{isEn ? 'Read →' : 'Yazıyı oku →'}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
