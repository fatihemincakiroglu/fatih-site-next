import Head from 'next/head'

// "Her Telden TV Yayın" uygulamasının YouTube API doğrulaması için gizlilik ve kullanım şartları sayfaları.
// İçerik iki dilli tek sayfada durur (Google OAuth incelemesi tek URL ister). Dizine eklenmez, sitemap'te yer almaz.

export const YT_SARTLAR = 'https://www.youtube.com/t/terms'
export const G_GIZLILIK = 'https://policies.google.com/privacy'
export const G_IZINLER = 'https://security.google.com/settings/security/permissions'
export const EPOSTA = 'vinc1deposu@gmail.com'
export const GIZLILIK_URL = '/her-telden-tv-gizlilik'
export const SARTLAR_URL = '/her-telden-tv-kullanim-sartlari'

const A = ({ href, children }) => (
  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} style={{ color: 'var(--orange)', textDecoration: 'underline' }}>{children}</a>
)

export const Mail = () => <A href={`mailto:${EPOSTA}`}>{EPOSTA}</A>
export const Link = A

const s = {
  h1: { fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 800, color: '#111', marginBottom: '12px', lineHeight: 1.2 },
  tarih: { color: '#999', fontSize: '14px', marginBottom: '40px', lineHeight: 1.6 },
  h2: { fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 800, color: '#111', margin: '32px 0 10px' },
  p: { fontSize: '15px', color: '#555', lineHeight: 1.8, marginBottom: '12px' },
  ul: { fontSize: '15px', color: '#555', lineHeight: 1.8, paddingLeft: '22px', marginBottom: '12px' },
  ayrac: { border: 0, borderTop: '2px solid #ede8e0', margin: '64px 0' },
}

export const P = ({ children }) => <p style={s.p}>{children}</p>
export const Ul = ({ children }) => <ul style={s.ul}>{children}</ul>
export const H2 = ({ children }) => <h2 style={s.h2}>{children}</h2>

export function Bolum({ id, lang, baslik, tarih, children }) {
  return (
    <section id={id} lang={lang}>
      <h1 style={s.h1}>{baslik}</h1>
      <p style={s.tarih}>{tarih}</p>
      {children}
    </section>
  )
}

export default function HerTeldenYasal({ title, description, path, children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`https://fatihemincakiroglu.com${path}`} />
      </Head>
      <div style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: '#faf9f7' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto', padding: '64px 24px 96px' }}>
          <p style={{ ...s.p, fontSize: '13px', marginBottom: '32px' }}>
            <a href="#tr" style={{ color: 'var(--orange)' }}>Türkçe</a> · <a href="#en" style={{ color: 'var(--orange)' }}>English</a>
          </p>
          {children}
        </div>
      </div>
    </>
  )
}

export const Ayrac = () => <hr style={s.ayrac} />
