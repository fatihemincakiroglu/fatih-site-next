import __si from '../styles/si/pages/blog.module.css'
import { enYol } from '../lib/en-sluglar'
import { getBlogKapak } from '../lib/blog-kapaklar'
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';

const KATEGORILER = {
  tr: [
    { id: 'all',       label: 'Tümü',        renk: '#111',    bg: '#f8f7f5', emoji: '✦' },
    { id: 'technical', label: 'Teknik SEO',   renk: '#b04003', bg: '#fff7ed', emoji: '⚙️' },
    { id: 'geo',       label: 'GEO',          renk: '#4f46e5', bg: '#eef2ff', emoji: '🤖' },
    { id: 'content',   label: 'İçerik',       renk: '#0369a1', bg: '#f0f9ff', emoji: '✍️' },
    { id: 'backlink',  label: 'Backlink',      renk: '#15803d', bg: '#f0fdf4', emoji: '🔗' },
    { id: 'ecommerce', label: 'E-Ticaret',     renk: '#b45309', bg: '#fffbeb', emoji: '🛍️' },
    { id: 'analytics', label: 'Analitik',      renk: '#7c3aed', bg: '#faf5ff', emoji: '📊' },
    { id: 'local',     label: 'Yerel SEO',     renk: '#be185d', bg: '#fdf2f8', emoji: '📍' },
    { id: 'strategy',  label: 'Strateji',      renk: '#0f766e', bg: '#f0fdfa', emoji: '🎯' },
  ],
  en: [
    { id: 'all',       label: 'All',          renk: '#111',    bg: '#f8f7f5', emoji: '✦' },
    { id: 'technical', label: 'Technical SEO', renk: '#b04003', bg: '#fff7ed', emoji: '⚙️' },
    { id: 'geo',       label: 'GEO',          renk: '#4f46e5', bg: '#eef2ff', emoji: '🤖' },
    { id: 'content',   label: 'Content',       renk: '#0369a1', bg: '#f0f9ff', emoji: '✍️' },
    { id: 'backlink',  label: 'Backlink',      renk: '#15803d', bg: '#f0fdf4', emoji: '🔗' },
    { id: 'ecommerce', label: 'E-Commerce',    renk: '#b45309', bg: '#fffbeb', emoji: '🛍️' },
    { id: 'analytics', label: 'Analytics',     renk: '#7c3aed', bg: '#faf5ff', emoji: '📊' },
    { id: 'local',     label: 'Local SEO',     renk: '#be185d', bg: '#fdf2f8', emoji: '📍' },
    { id: 'strategy',  label: 'Strategy',      renk: '#0f766e', bg: '#f0fdfa', emoji: '🎯' },
  ],
}



const SAYFA_BOYU = 21

const KAT_MAP = { technical: 'technical', geo: 'geo', content: 'content', backlink: 'backlink', ecommerce: 'ecommerce', analytics: 'analytics', local: 'local', strategy: 'strategy' }

// Kart görseli: kapak varsa 16:9 görsel, yoksa kategori renginde yer tutucu.
// Böylece görseli olan ve olmayan kartlar aynı hizada durur.
function KartGorseli({ slug, kat, alt, sizes, priority = false, isEn = false }) {
  const kapak = getBlogKapak(slug, isEn)
  return (
    <div className={__si.s0gew51} style={{ position: 'relative', background: kat.bg }}>
      {kapak ? (
        <Image src={kapak} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
      ) : (
        <div className={__si.sz0Y57s} aria-hidden="true" style={{ position: 'absolute', background: `linear-gradient(135deg, ${kat.bg}, ${kat.renk}22)` }}>
          {kat.emoji}
        </div>
      )}
    </div>
  )
}

export default function Page(props) {
  const YAZILAR = props.yazilar || []
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktifKat, setAktifKat] = useState('all')
  const [arama, setArama] = useState('')
  const kategoriler = isEn ? KATEGORILER.en : KATEGORILER.tr

  const [gosterilen, setGosterilen] = useState(SAYFA_BOYU)
  const filtered = YAZILAR.filter(y => {
    const katMatch = aktifKat === 'all' || y.kategori === aktifKat
    const baslik = y.baslik
    const aramaMatch = !arama || baslik.toLowerCase().includes(arama.toLowerCase())
    return katMatch && aramaMatch
  })

  // En çok okunanlar önde (lib/blog-populerlik.js); aramada değil, listede ilk 3'ü öne çıkan kartlar.
  const featured = arama ? [] : filtered.slice(0, 3)
  const rest = arama ? filtered : filtered.slice(3)
  // Hız: ilk açılışta 21 kart (+3 öne çıkan = 24), gerisi "Daha fazla göster" ile
  const gorunenRest = rest.slice(0, gosterilen)

  const getKat = (id) => kategoriler.find(k => k.id === id) || kategoriler[0]

  const t = isEn ? {
    badge: 'BLOG',
    h1a: 'SEO & GEO',
    h1b: 'Insights',
    desc: `${YAZILAR.length} articles on SEO, GEO and digital marketing. Practical, actionable, data-driven.`,
    placeholder: 'Search articles...',
    minRead: 'min read',
    read: 'Read',
    featured_label: 'Most Read',
    more: 'Show more articles',
    noResult: 'No articles found.',
    noResult_sub: 'Try a different search term or category.',
    all_in: 'All articles in',
    breadcrumb: ['Home', 'Blog'],
  } : {
    badge: 'BLOG',
    h1a: 'SEO & GEO',
    h1b: 'Rehberleri',
    desc: `${YAZILAR.length} makale: SEO, GEO ve dijital pazarlama üzerine güncel, uygulanabilir, veriye dayalı içgörüler.`,
    placeholder: 'Yazılarda ara...',
    minRead: 'dk okuma',
    read: 'Oku',
    featured_label: 'En Çok Okunanlar',
    more: 'Daha fazla yazı göster',
    noResult: 'Makale bulunamadı.',
    noResult_sub: 'Farklı bir arama terimi veya kategori deneyin.',
    all_in: 'Tüm makaleler:',
    breadcrumb: ['Ana Sayfa', 'Blog'],
  }

  return (
    <>
      <Head>
        <title>{isEn ? 'SEO & GEO Blog | Fatih Emin Çakıroğlu' : 'SEO ve GEO Blog | Fatih Emin Çakıroğlu'}</title>
        <meta name="description" content={isEn ? `${YAZILAR.length}+ in-depth articles on SEO, GEO, technical SEO and digital marketing strategy. Practical insights to grow your organic search visibility.` : `Teknik SEO, GEO, içerik stratejisi ve dijital pazarlama üzerine ${YAZILAR.length}+ derinlemesine makale. Organik görünürlüğünüzü artıracak içgörüleri keşfedin.`} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/blog' : 'https://fatihemincakiroglu.com/blog'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context":"https://schema.org","@type":"Blog","name": isEn ? "Fatih Emin Çakıroğlu Blog" : "Fatih Emin Çakıroğlu Blog","url": isEn ? "https://fatihemincakiroglu.com/en/blog" : "https://fatihemincakiroglu.com/blog","author":{"@type":"Person","name":"Fatih Emin Çakıroğlu"} }) }} />
      </Head>

      <div className={__si.s6XCpt9}>

        {/* Breadcrumb */}
        <div className={__si.swm5nIU}>
          <div className={__si.s2Ax4pw}>
            <Link className={__si.srq4xF1} href={isEn ? "/en" : "/"}>{t.breadcrumb[0]}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumb[1]}</span>
          </div>
        </div>

        {/* Hero */}
        <div className={__si.sNqHYNi} style={{ position: 'relative' }}>
          <div className={__si.s7KLYwR} style={{ position: 'absolute' }} />
          <div className={__si.swj1Pn6} style={{ position: 'relative' }}>
            <div className={__si.s2D4Ax8}>
              <div>
                <span className={__si.s35CxhV}>{t.badge}</span>
                <h1 className={__si.sGzgHzW}>
                  {t.h1a}<br />
                  <span className={__si.sxZGVjx}>{t.h1b}</span>
                </h1>
              </div>
              <div className={__si.sUyDix7}>
                <p className={__si.sTjEn0v}>{t.desc}</p>
                {/* Arama */}
                <div className={__si.sEkMSEe}>
                  <span className={__si.srPECUt}>🔍</span>
                  <input className={__si.swOsYpI} type="text" placeholder={t.placeholder} value={arama}
                    onChange={e => { setArama(e.target.value); setAktifKat('all'); setGosterilen(SAYFA_BOYU) }}
                    style={{ '::placeholder': { color: '#6b7280' } }} />
                  {arama && <button className={__si.sxz5ACa} onClick={() => setArama('')}>✕</button>}
                </div>
              </div>
            </div>

            {/* Kategori Pills */}
            <div className={__si.sylUnxo}>
              {kategoriler.map(k => (
                <button className={__si.sDpffTH} key={k.id} onClick={() => { setAktifKat(k.id); setArama(''); setGosterilen(SAYFA_BOYU) }}
                  style={{ fontWeight: aktifKat === k.id ? 700 : 400, color: aktifKat === k.id ? '#fff' : '#6b7280', borderBottom: aktifKat === k.id ? `3px solid ${k.renk === '#111' ? 'var(--orange)' : k.renk}` : '3px solid transparent' }}>
                  <span>{k.emoji}</span> {k.label}
                  <span className={__si.sStoyVx} style={{ background: aktifKat === k.id ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.06)' }}>
                    {k.id === 'all' ? YAZILAR.length : YAZILAR.filter(y => y.kategori === k.id).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* İçerik */}
        <div className={__si.sxN2EtT}>

          {filtered.length === 0 ? (
            <div className={__si.sCBLkR7}>
              <div className={__si.sw9SlMy}>🔍</div>
              <h3 className={__si.sN6xUhr}>{t.noResult}</h3>
              <p className={__si.sFWNWj3}>{t.noResult_sub}</p>
            </div>
          ) : (
            <>
              {/* Featured Grid - sadece all ve kategori filtresinde göster, aramada gösterme */}
              {!arama && featured.length > 0 && (
                <div className={__si.sbT6A9g}>
                  <div className={__si.sx1wWnR}>
                    <span className={__si.sBT7Apt}>
                      ★ {t.featured_label}
                    </span>
                    <div className={__si.s9EcdOz} />
                  </div>
                  <div className={`blog-featured ${__si.sxzz4Rd}`} style={{ display: 'grid', gridTemplateColumns: featured.length >= 2 ? '2fr 1fr' : '1fr' }}>
                    {featured.slice(0, 1).map((y, i) => {
                      const kat = getKat(y.kategori)
                      const baslik = y.baslik
                      const ozet = y.ozet
                      return (
                        <Link key={i} href={isEn ? enYol(y.slug) : `/${y.slug}`}
                          className={`${(featured.length >= 2 ? undefined : 'blog-featured-card') || ''} ${__si.s3CFJ2Y}`}
                          style={{ background: kat.bg, borderRadius: '20px', border: `1px solid ${kat.renk}20`, display: 'grid', gridTemplateColumns: featured.length >= 2 ? '1fr' : '1fr 1fr', position: 'relative' }}
                          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 16px 48px ${kat.renk}20` }}
                          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
                          <KartGorseli slug={y.slug} kat={kat} alt={baslik} isEn={isEn} sizes="(max-width: 768px) 100vw, 760px" priority />
                          <div className={__si.sxNxvNx}>
                          <div>
                            <div className={__si.sibpD7l}>
                              <span className={__si.sqeoszZ} style={{ color: kat.renk, borderRadius: '20px', border: `1px solid ${kat.renk}30` }}>{kat.emoji} {kat.label}</span>
                              <span className={__si.sEfzcV2} style={{ color: kat.renk }}>{y.sure} {t.minRead}</span>
                            </div>
                            <h2 className={__si.sf1kn71}>{baslik}</h2>
                            <p className={__si.seaR1iq}>{ozet}</p>
                          </div>
                          <div className={__si.sOWzxgQ} style={{ color: kat.renk }}>
                            {t.read} <span className={__si.s69LHMD}>→</span>
                          </div>
                          </div>
                        </Link>
                      )
                    })}
                    {featured.length >= 2 && (
                      <div className={__si.spK6kjG}>
                        {featured.slice(1, 3).map((y, i) => {
                          const kat = getKat(y.kategori)
                          const baslik = y.baslik
                          return (
                            <Link className={__si.sUiA7YG} key={i} href={isEn ? enYol(y.slug) : `/${y.slug}`}
                              style={{ background: kat.bg, borderRadius: '16px', border: `1px solid ${kat.renk}20` }}
                              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
                              onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}>
                              <div>
                                <span className={__si.shR1Ll7} style={{ color: kat.renk, borderRadius: '20px', border: `1px solid ${kat.renk}30` }}>{kat.emoji} {kat.label}</span>
                                <h3 className={__si.s1wTmwd}>{baslik}</h3>
                              </div>
                              <div className={__si.sZMojk8} style={{ color: kat.renk }}>{t.read} →</div>
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Rest articles */}
              {(arama ? filtered : rest).length > 0 && (
                <div>
                  {!arama && rest.length > 0 && (
                    <div className={__si.sx1wWnR}>
                      <span className={__si.sBT7Apt}>
                        {t.all_in} {aktifKat !== 'all' ? getKat(aktifKat).label : ''} ({(arama ? filtered : rest).length})
                      </span>
                      <div className={__si.s9EcdOz} />
                    </div>
                  )}
                  <div className={`blog-grid ${__si.szmix9B}`} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    {gorunenRest.map((y, i) => {
                      const kat = getKat(y.kategori)
                      const baslik = y.baslik
                      const ozet = y.ozet
                      return (
                        <Link className={__si.sfekgmD} key={i} href={isEn ? enYol(y.slug) : `/${y.slug}`}
                          style={{ borderTop: `3px solid ${kat.renk}` }}
                          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)' }}
                          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
                          <KartGorseli slug={y.slug} kat={kat} alt={baslik} isEn={isEn} sizes="(max-width: 768px) 100vw, 400px" />
                          <div className={__si.s4D4jeu}>
                          <div className={__si.sxYavoF}>
                            <span className={__si.s69LHMD}>{kat.emoji}</span>
                            <span className={__si.sJavnjR} style={{ color: kat.renk }}>{kat.label}</span>
                            <span className={__si.sEM213t}>{y.sure} {t.minRead}</span>
                          </div>
                          <h3 className={__si.sJdpEXL}>{baslik}</h3>
                          <p className={__si.sDnQbJv}>{ozet}</p>
                          <div className={__si.sb2vkVI} style={{ color: kat.renk }}>{t.read} →</div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                  {rest.length > gorunenRest.length && (
                    <div className={__si.st297WC}>
                      <button type="button" onClick={() => setGosterilen(g => g + 24)} className="blog-daha-fazla">
                        {t.more} ({rest.length - gorunenRest.length})
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        input::placeholder { color: #6b7280; }
        .blog-daha-fazla { padding: 14px 28px; border-radius: 10px; border: 1px solid #ddd; background: #fff; color: #111; font-weight: 700; font-size: 14px; cursor: pointer; font-family: var(--font-body); }
        .blog-daha-fazla:hover { border-color: var(--orange); color: var(--orange); }
        ::-webkit-scrollbar { height: 0; }
        @media (max-width: 768px) {
          .blog-featured { grid-template-columns: minmax(0, 1fr) !important; }
          .blog-grid { grid-template-columns: minmax(0, 1fr) !important; }
          .blog-featured-card { grid-template-columns: minmax(0, 1fr) !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      ` }} />
    </>
  )
}

// Liste verisi yalnızca derleme sırasında okunur; tarayıcıya sayfanın dilindeki kısa liste gider.
export async function getStaticProps() {
  const { blogListesi } = await import('../lib/blog-liste')
  return { props: { yazilar: blogListesi('tr') } }
}
