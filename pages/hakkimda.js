import __si from '../styles/si/pages/hakkimda.module.css'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import YazarFoto from '../components/YazarFoto';
import SiralamaKaniti from '../components/SiralamaKaniti';

/* ═══════════════════════════════════════════════════
   VERİ KATMANI
═══════════════════════════════════════════════════ */

const TIMELINE = {
  tr: [
    { yil: '2009-2013', ikon: '🎓', renk: '#4f46e5', baslik: 'Marmara Üniversitesi', alt: 'Bilgisayar ve Öğretim Teknolojileri Eğitimi', detay: 'Eğitim teknolojileri, pedagoji ve bilgisayar bilimleri üzerine lisans eğitimi. Teknoloji ile öğrenmeyi birleştirme tutkusu bu dönemde filizlendi.' },
    { yil: '2013-2018', ikon: '📚', renk: '#0369a1', baslik: 'IB Öğretmeni', alt: 'Uluslararası Bakalorya Programı · Özel Okul', detay: '5 yıl boyunca IB eğitimi veren özel bir okulda görev yaptım. Teknoloji destekli öğrenme metodolojileri geliştirdim. Analitik düşünme ve veri odaklı karar alma süreçleri bu dönemde şekillendi.' },
    { yil: '2018-2020', ikon: '📈', renk: '#b45309', baslik: 'SEO Uzmanı - Ajans', alt: 'Dijital Pazarlama Ajansı', detay: 'Dijital pazarlamaya geçişin ilk yılları. Teknik SEO, içerik stratejisi ve e-ticaret optimizasyonu alanlarında hızla büyüdüm. İlk büyük ölçekli projelerde liderlik üstlendim.' },
    { yil: '2020-2022', ikon: '🚀', renk: '#15803d', baslik: 'Kıdemli SEO Uzmanı', alt: 'E-Ticaret & Büyük Ölçekli Projeler', detay: 'Türkiye\'nin lider markalarının SEO stratejilerinde aktif rol. Programatik SEO, Core Web Vitals optimizasyonu ve yapay zekâ destekli içerik süreçlerinde öncü çalışmalar.' },
    { yil: '2022-Günümüz', ikon: '🌐', renk: '#b04003', baslik: 'Bağımsız SEO & GEO Danışmanı', alt: 'fatihemincakiroglu.com', detay: 'Bağımsız danışmanlık döneminde 150+ marka, 14 sektör. SEO\'nun ötesinde GEO (Generative Engine Optimization) ve yapay zekâ arama sistemlerinde görünürlük konusunda öncü çalışmalar.' },
  ],
  en: [
    { yil: '2009-2013', ikon: '🎓', renk: '#4f46e5', baslik: 'Marmara University', alt: 'Computer Education & Instructional Technology', detay: 'Bachelor\'s studies combining educational technology, pedagogy and computer science. Passion for merging technology with learning took root during this period.' },
    { yil: '2013-2018', ikon: '📚', renk: '#0369a1', baslik: 'IB Teacher', alt: 'International Baccalaureate Program · Private School', detay: '5 years at an IB-certified private school developing technology-assisted learning methodologies. Analytical thinking and data-driven decision-making were deeply internalized.' },
    { yil: '2018-2020', ikon: '📈', renk: '#b45309', baslik: 'SEO Specialist (Agency)', alt: 'Digital Marketing Agency', detay: 'First years transitioning to digital marketing. Rapid growth in technical SEO, content strategy and e-commerce optimization. Led first large-scale projects.' },
    { yil: '2020-2022', ikon: '🚀', renk: '#15803d', baslik: 'Senior SEO Specialist', alt: 'E-Commerce & Large-Scale Projects', detay: 'Active role in SEO strategies for Turkey\'s leading brands. Pioneering work in programmatic SEO, Core Web Vitals optimization and AI-assisted content workflows.' },
    { yil: '2022-Present', ikon: '🌐', renk: '#b04003', baslik: 'Independent SEO & GEO Consultant', alt: 'fatihemincakiroglu.com', detay: 'Independent consulting across 150+ brands in 14 sectors. Pioneering GEO (Generative Engine Optimization) for visibility in AI search systems like ChatGPT, Perplexity and Google AI Overview.' },
  ],
}

// Hakkımda sayfasından vaka ve referans sayfalarına yönlendiren kartlar
const KANIT_LOGOLAR = ['akallar-otel', 'alagoz-ecza', 'doga-eczanesi', 'hekimoglu-collection', 'lume', 'meridian-services', 'botanik-bahce', 'cloudlet-systems']

const BECERILER = [
  {
    ikon: '⚙️', renk: '#b04003',
    tr: 'Teknik SEO', en: 'Technical SEO', seviye: 98,
    liste: { tr: ['Core Web Vitals (LCP, INP, CLS) optimizasyonu', 'Crawl bütçesi & indexleme yönetimi', 'Schema markup & yapısal veri (JSON-LD)', 'JavaScript SEO & SSR/SSG mimarileri', 'Log dosyası analizi', 'Teknik SEO denetimi (100+ checkpoint)', 'Site migrasyonu & URL yeniden yapılandırma'],
             en: ['Core Web Vitals (LCP, INP, CLS) optimization', 'Crawl budget & indexing management', 'Schema markup & structured data (JSON-LD)', 'JavaScript SEO & SSR/SSG architectures', 'Log file analysis', 'Technical SEO audit (100+ checkpoints)', 'Site migration & URL restructuring'] },
  },
  {
    ikon: '🤖', renk: '#4f46e5',
    tr: 'GEO & AI SEO', en: 'GEO & AI SEO', seviye: 94,
    liste: { tr: ['Google AI Overview kaynak optimizasyonu', 'LLMs.txt implementasyonu', 'Entity & Knowledge Graph stratejisi', 'Perplexity ve ChatGPT Search görünürlüğü', 'RAG mimarisi ve grounding anlayışı', 'Citation mimarisi inşası', 'AI içerik kalite filtresi'],
             en: ['Google AI Overview source optimization', 'LLMs.txt implementation', 'Entity & Knowledge Graph strategy', 'Perplexity & ChatGPT Search visibility', 'RAG architecture & grounding understanding', 'Citation architecture building', 'AI content quality filtering'] },
  },
  {
    ikon: '✍️', renk: '#0369a1',
    tr: 'İçerik Stratejisi', en: 'Content Strategy', seviye: 92,
    liste: { tr: ['Topical authority inşa metodolojisi', 'Pillar-cluster içerik mimarisi', 'E-E-A-T optimizasyonu', 'Anahtar kelime araştırması & niyet analizi', 'Programatik SEO şablonları', 'İçerik denetimi & güncelleme süreçleri', 'Editoryal takvimleme'],
             en: ['Topical authority building methodology', 'Pillar-cluster content architecture', 'E-E-A-T optimization', 'Keyword research & intent analysis', 'Programmatic SEO templates', 'Content audit & refresh workflows', 'Editorial calendar management'] },
  },
  {
    ikon: '📊', renk: '#15803d',
    tr: 'Analitik & Araçlar', en: 'Analytics & Tools', seviye: 90,
    liste: { tr: ['Google Search Console ileri düzey kullanım', 'GA4 & Looker Studio dashboard\'ları', 'Ahrefs & SEMrush (uzman seviye)', 'Screaming Frog & log analizörler', 'A/B test metodolojisi', 'Python ile temel veri analizi', 'SEO ROI raporlama'],
             en: ['Google Search Console advanced usage', 'GA4 & Looker Studio dashboards', 'Ahrefs & SEMrush (expert level)', 'Screaming Frog & log analyzers', 'A/B testing methodology', 'Basic data analysis with Python', 'SEO ROI reporting'] },
  },
]

const ISTATISTIKLER = [
  { rakam: '8+', tr: 'Yıl toplam deneyim', en: 'Years total experience', renk: '#4f46e5' },
  { rakam: '5',   tr: 'Yıl öğretmenlik', en: 'Years teaching', renk: '#0369a1' },
  { rakam: '5',   tr: 'Yıl SEO uzmanlığı', en: 'Years SEO expertise', renk: '#b04003' },
  { rakam: '150+',tr: 'Marka', en: 'Brands served', renk: '#15803d' },
  { rakam: '14',  tr: 'Sektör', en: 'Sectors', renk: '#b45309' },
  { rakam: '%312',tr: 'Ort. trafik artışı', en: 'Avg. traffic growth', renk: '#be185d' },
]

const KARSILASTIRMA = {
  tr: {
    baslik: 'Öğretmen Geçmişinin SEO\'ya Katkısı',
    cols: ['Özellik', 'Geleneksel SEO Uzmanı', 'Öğretmen Geçmişli SEO Uzmanı'],
    rows: [
      ['Müşteri eğitimi', 'Rapor verir', 'Öğretir ve açıklar'],
      ['Strateji aktarımı', 'Teknik jargon', 'Anlaşılır dil'],
      ['Öğrenme hızı', 'Standart', 'Yapılandırılmış & hızlı'],
      ['Metodoloji', 'Deneme-yanılma', 'Sistematik pedagoji'],
      ['Algoritma değişimleri', 'Tepkisel', 'Proaktif adaptasyon'],
    ],
  },
  en: {
    baslik: 'How a Teaching Background Elevates SEO',
    cols: ['Attribute', 'Traditional SEO Expert', 'Teacher-Background SEO Expert'],
    rows: [
      ['Client education', 'Delivers reports', 'Teaches and explains'],
      ['Strategy transfer', 'Technical jargon', 'Clear language'],
      ['Learning speed', 'Standard', 'Structured & fast'],
      ['Methodology', 'Trial & error', 'Systematic pedagogy'],
      ['Algorithm changes', 'Reactive', 'Proactive adaptation'],
    ],
  },
}

const TESTIMONIALS = [
  {
    tr: 'Karmaşık SEO konularını bu kadar net anlatan bir danışmanla daha önce çalışmadık. Eğitimci geçmişi belli. Her şeyi öğretiyor, sadece yapıyor değil.',
    en: 'We\'ve never worked with a consultant who explains complex SEO topics this clearly. His teaching background shows. He teaches everything, not just does it.',
    isim: 'Ahmet B.', unvan_tr: 'Pazarlama Direktörü', unvan_en: 'Marketing Director',
    sektor_tr: 'E-Ticaret', sektor_en: 'E-Commerce',
  },
  {
    tr: 'GEO konusundaki öngörüsü 6 ay önce AI Overview\'da kaynak olmamızı sağladı. Rakiplerimiz hâlâ nasıl yapıldığını anlamaya çalışıyor.',
    en: 'His GEO foresight got us cited in AI Overview 6 months ahead of our competitors. They\'re still trying to figure out how it\'s done.',
    isim: 'Selin Y.', unvan_tr: 'CMO', unvan_en: 'CMO',
    sektor_tr: 'Fintech', sektor_en: 'Fintech',
  },
  {
    tr: 'Hem öğretmen hem danışman kimliğini çok iyi harmanlıyor. Ekibimiz SEO\'yu gerçekten öğrendi; sadece rapor almadık, strateji kavradık.',
    en: 'Blends teacher and consultant identity brilliantly. Our team actually learned SEO. We didn\'t just receive reports, we understood the strategy.',
    isim: 'Mert K.', unvan_tr: 'Genel Müdür', unvan_en: 'General Manager',
    sektor_tr: 'SaaS', sektor_en: 'SaaS',
  },
]

const FAQS = {
  tr: [
    { s: 'Öğretmenlikten SEO\'ya geçişiniz nasıl oldu?', c: 'IB öğretmenliği sırasında teknolojiyi öğrenme süreçlerine entegre etmek beni analitik düşünmeye yöneltti. Öğrencilerimin performans verilerini takip ederken veri ile karar almanın gücünü fark ettim. SEO\'nun yapısı (içerik kalitesi, kullanıcı odaklılık, sürekli öğrenme döngüsü) öğretmenlikle birebir örtüşüyordu. Bu geçiş çok doğal hissettirdi.' },
    { s: 'Hangi sektörlerde deneyiminiz bulunuyor?', c: 'E-ticaret, fintech, sağlık, hukuk, SaaS, gayrimenkul, turizm, eğitim, medya, sigortacılık, havacılık, otomotiv dahil 14 farklı sektörde çalıştım. Her sektörün kendine özgü arama davranışı, E-E-A-T gereksinimleri ve rekabet dinamikleri olduğunu bizzat deneyimledim.' },
    { s: 'GEO\'ya neden odaklandınız?', c: '2023\'te yapay zekâ destekli arama motorlarının kullanıcı davranışını dönüştürmeye başladığını erken fark ettim. Öğretmenlik geçmişim sayesinde yeni disiplinleri hızla sistemize etme konusunda rahatım. GEO\'nun SEO\'nun bir uzantısı değil, tamamen ayrı bir disiplin olduğunu ve bu alana erken yatırım yapmanın kritik olduğunu gördüm.' },
    { s: 'Danışmanlık süreciniz nasıl işliyor?', c: 'Her proje ücretsiz bir keşif görüşmesiyle başlar. Sitenizi, hedeflerinizi ve rekabet ortamınızı derinlemesine analiz ederek özel bir yol haritası hazırlarım. Ardından aylık retainer veya proje bazlı iş birliği modellerinden birini seçeriz. Tüm çalışmalar şeffaf raporlama ve haftalık güncellemeye dayanır.' },
    { s: 'Öğretmenlik SEO danışmanlığında ne fark yaratıyor?', c: 'İki kritik avantaj sağlıyor: (1) Karmaşık teknik konuları anlaşılır biçimde aktarabiliyorum; müşterilerim neden ve nasıl çalıştığını anlıyor, körü körüne rapor takip etmiyor. (2) Öğrenmeyi sürekli bir süreç olarak görüyorum. Algoritma güncellemeleri geldiğinde, eğitimci refleksiyle sistematik adaptasyon yapıyorum.' },
  ],
  en: [
    { s: 'How did you transition from teaching to SEO?', c: 'Integrating technology into learning during my IB teaching years pushed me toward analytical thinking. While tracking my students\' performance data, I realized the power of data-driven decisions. SEO\'s structure (content quality, user focus, continuous learning cycles) mirrored teaching perfectly. The transition felt very natural.' },
    { s: 'Which sectors do you have experience in?', c: 'I have worked across 14 sectors including e-commerce, fintech, healthcare, legal, SaaS, real estate, tourism, education, media, insurance, aviation and automotive. I\'ve personally experienced how each sector has unique search behaviors, E-E-A-T requirements and competitive dynamics.' },
    { s: 'Why did you focus on GEO?', c: 'In 2023, I was early to recognize that AI-powered search engines were beginning to transform user behavior. My teaching background makes me comfortable with systematizing new disciplines rapidly. I saw that GEO is not an extension of SEO but an entirely separate discipline, and that early investment would be critical.' },
    { s: 'How does your consulting process work?', c: 'Every project starts with a free discovery call. I conduct a deep analysis of your site, goals and competitive landscape, then prepare a custom roadmap. We then choose either a monthly retainer or project-based collaboration model. All work is based on transparent reporting and weekly updates.' },
    { s: 'What difference does a teaching background make in SEO consulting?', c: 'It provides two critical advantages: (1) I communicate complex technical topics clearly, so clients understand the why and how, not just follow reports blindly. (2) I view learning as a continuous process. When algorithm updates arrive, I approach adaptation with an educator\'s systematic mindset.' },
  ],
}

/* ═══════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════ */
export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktifSkill, setAktifSkill] = useState(0)
  const [aktifFaq, setAktifFaq] = useState(null)
  const [slideIdx, setSlideIdx] = useState(0)
  const [tlIdx, setTlIdx] = useState(4) // default: present
  const [statsVisible, setStatsVisible] = useState(false)
  const statsRef = useRef(null)
  const timeline = isEn ? TIMELINE.en : TIMELINE.tr
  const faqlar = isEn ? FAQS.en : FAQS.tr
  const skill = BECERILER[aktifSkill]
  const karsilastirma = isEn ? KARSILASTIRMA.en : KARSILASTIRMA.tr

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true) }, { threshold: 0.2 })
    if (statsRef.current) obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const t = setInterval(() => setSlideIdx(i => (i + 1) % TESTIMONIALS.length), 4500)
    return () => clearInterval(t)
  }, [])

  const t = isEn ? {
    badge: 'ABOUT ME',
    h1a: 'From Classroom',
    h1b: 'to AI Search.',
    tagline: 'Teacher → Analyst → SEO & GEO Expert',
    intro: 'I graduated from Marmara University\'s Computer Education and Instructional Technology department, then spent 5 years as an IB teacher applying technology-driven learning methods. Since 2018 I\'ve been a dedicated SEO specialist, and since 2022 an independent consultant pioneering GEO alongside SEO.',
    story_h2: 'My Story',
    p1: 'After graduating from Marmara University\'s Computer Education and Instructional Technology department, I started my career as a teacher at an IB-certified private school. During five years of applying innovative, technology-assisted learning methods, I discovered the power of making decisions with data.',
    p2: 'In 2018 I made a deliberate pivot to digital marketing and began my SEO career at an agency. In those early years I worked on large-scale e-commerce and fintech projects, rising to a senior role by 2020 working with Turkey\'s leading brands.',
    p3: 'Since 2022 I have operated as an independent SEO & GEO consultant. Working with 150+ brands across 14 sectors, I was early to recognize that AI is rewriting the future of search. Today I specialize not only in SEO but in GEO: being cited as a source in ChatGPT, Perplexity and Google AI Overview.',
    edu_h2: 'Education',
    timeline_h2: 'Career Journey',
    stats_h2: 'By the Numbers',
    skills_h2: 'Expertise & Skills',
    table_h2: 'The Teaching Advantage',
    testimonials_h2: 'Client Voices',
    faq_h2: 'Common Questions',
    cta_h2: "Let's Work Together",
    cta_p: 'Book a free discovery call. I\'ll analyze your site and deliver a custom growth roadmap.',
    cta_btn: 'Book a Free Call →',
    breadcrumb: ['Home', 'About'],
    available: 'Available for projects',
    cur: 'Current',
    capabilities: 'Capabilities',
    other: 'Other Skills',
  } : {
    badge: 'HAKKIMDA',
    h1a: 'Sınıftan',
    h1b: 'Yapay Zekâ Aramasına.',
    tagline: 'Öğretmen → Analist → SEO & GEO Uzmanı',
    intro: 'Marmara Üniversitesi Bilgisayar ve Öğretim Teknolojileri bölümünden mezun olduktan sonra 5 yıl IB öğretmenliği yaptım. 2018\'den itibaren SEO uzmanıyım; 2022\'den bu yana GEO alanında öncü bir bağımsız danışmanam.',
    story_h2: 'Hikâyem',
    p1: 'Marmara Üniversitesi Bilgisayar ve Öğretim Teknolojileri bölümünden mezun olarak IB eğitimi veren özel bir okulda öğretmen olarak kariyerime başladım. Beş yıl boyunca teknoloji destekli yenilikçi öğrenme yöntemleri uygularken verimle karar almanın gücünü içselleştirdim.',
    p2: '2018\'de dijital pazarlamaya geçerek SEO kariyerime ajans ortamında başladım. E-ticaret ve fintech başta olmak üzere büyük ölçekli projelerde hızla deneyim kazandım ve 2020 itibarıyla Türkiye\'nin lider markalarıyla çalışan kıdemli bir rol üstlendim.',
    p3: '2022\'den bu yana bağımsız SEO & GEO danışmanı olarak çalışıyorum. 14 sektörde 150+ markayla çalışarak yapay zekânın aramanın geleceğini yeniden yazdığını erken fark ettim. Bugün SEO\'nun yanı sıra ChatGPT, Perplexity ve Google AI Overview\'da kaynak olma disiplini olan GEO\'da uzmanlaşmış durumdayım.',
    edu_h2: 'Eğitim',
    timeline_h2: 'Kariyer Yolculuğu',
    stats_h2: 'Rakamlarla',
    skills_h2: 'Uzmanlık & Beceriler',
    table_h2: 'Öğretmenliğin SEO\'ya Katkısı',
    testimonials_h2: 'Müşteriler Ne Diyor?',
    faq_h2: 'Sık Sorulan Sorular',
    cta_h2: 'Birlikte Çalışalım',
    cta_p: 'Ücretsiz keşif görüşmesi ayarlayın. Sitenizi analiz edip özel büyüme yol haritanızı hazırlayacağım.',
    cta_btn: 'Ücretsiz Görüşme Başlat →',
    breadcrumb: ['Ana Sayfa', 'Hakkımda'],
    available: 'Yeni projelere açık',
    cur: 'Günümüz',
    capabilities: 'Yetenekler',
    other: 'Diğer Beceriler',
  }

  return (
    <>
      <Head>
        <title>{isEn ? 'About Me | Fatih Emin Çakıroğlu, SEO Expert' : 'Hakkımda | SEO ve GEO Uzmanı Fatih Emin Çakıroğlu'}</title>
        <meta name="description" content={isEn ? 'My path from IB teaching to independent SEO and GEO consulting. 8+ years of experience advising 150+ brands across 14 different industries.' : "IB öğretmenliğinden bağımsız SEO ve GEO danışmanlığına uzanan yolculuğum. 8+ yıl deneyim ve 14 sektörde 150'den fazla markaya danışmanlık."} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/about' : 'https://fatihemincakiroglu.com/hakkimda'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context":"https://schema.org","@type":"Person","name":"Fatih Emin Çakıroğlu","jobTitle":isEn?"SEO & GEO Consultant":"SEO & GEO Danışmanı","url":"https://fatihemincakiroglu.com","alumniOf":{"@type":"EducationalOrganization","name":"Marmara University"},"knowsAbout":["SEO","GEO","Technical SEO","Content Strategy","Generative Engine Optimization"],"sameAs":["https://www.linkedin.com/in/fatihemincakiroglu/"] }) }} />
      </Head>

      <div className={__si.stxIhSx}>

        {/* BREADCRUMB */}
        <div className={__si.s9agVv2}>
          <div className={__si.srhxtBf}>
            <Link className={__si.swoygOh} href={isEn ? "/en" : "/"}>{t.breadcrumb[0]}</Link>
            <span>›</span>
            <span className={__si.sxwTo9u}>{t.breadcrumb[1]}</span>
          </div>
        </div>

        {/* ══ HERO ══════════════════════════════════════════ */}
        <section className={__si.sqdEm28} style={{ position:'relative' }}>
          {/* grid bg */}
          <div className={__si.sjxyGxF} style={{ position:'absolute' }} />
          <div className={__si.sEo5ffJ} style={{ position:'absolute', top:0 }} />

          <div className={__si.sxgo0i2} style={{ position:'relative', display:'grid', gridTemplateColumns:'1fr 260px' }}>
            <div>
              <span className={__si.sLnq2xx}>{t.badge}</span>
              <h1 className={__si.sCfJRt6}>
                <span className={__si.svSk8dm}>{t.h1a}</span>{' '}
                <span className={__si.s702a9c}>{t.h1b}</span>
              </h1>
              {/* tagline pill */}
              <div className={__si.swLvb5b}>
                {t.tagline.split(' → ').map((step, i, arr) => (
                  <span className={__si.snnm2aw} key={i}>
                    <span className={__si.sdn51K7} style={{ color: i === arr.length-1 ? 'var(--orange)' : '#9ca3af', borderRadius:'20px', background: i === arr.length-1 ? 'rgba(232,86,10,0.12)' : 'rgba(255,255,255,0.05)', border: i === arr.length-1 ? '1px solid rgba(232,86,10,0.3)' : '1px solid rgba(255,255,255,0.08)' }}>{step}</span>
                    {i < arr.length-1 && <span className={__si.sjNZoYF}>→</span>}
                  </span>
                ))}
              </div>
              <p className={__si.sJboH5T}>{t.intro}</p>
              <div className={__si.sRpnaax}>
                <Link className={__si.s6ulvzs} href={isEn?'/en/contact':'/iletisim'}>
                  {isEn ? 'Work With Me →' : 'Benimle Çalış →'}
                </Link>
                <a className={__si.sfxOU7k} href="https://www.linkedin.com/in/fatihemincakiroglu/" target="_blank" rel="noreferrer">
                  LinkedIn →
                </a>
              </div>
            </div>

            {/* Avatar card */}
            <div className={__si.sf5tnlZ}>
              <div style={{ position:'relative' }}>
                <YazarFoto size={180} priority style={{ boxShadow: '0 0 0 6px rgba(232,86,10,0.15),0 0 0 12px rgba(232,86,10,0.06)' }} />
                <div className={__si.sLEtS3a} style={{ position:'absolute' }}>
                  <span className={__si.sP9x5Vx} />
                  <span className={__si.svnubwu}>{t.available}</span>
                </div>
              </div>
              <div className={__si.sXMEZrZ}>
                <div className={__si.sXKmrFj}>{isEn ? 'Quick Facts' : 'Kısa Özet'}</div>
                {[
                  { icon:'📍', text: isEn ? 'Istanbul, Turkey' : 'İstanbul, Türkiye' },
                  { icon:'🎓', text: isEn ? 'IB Teacher (5 yrs)' : 'IB Öğretmeni (5 yıl)' },
                  { icon:'🔍', text: isEn ? 'SEO Expert (5 yrs)' : 'SEO Uzmanı (5 yıl)' },
                  { icon:'🤖', text: isEn ? 'GEO Pioneer' : 'GEO Öncüsü' },
                ].map((f,i) => (
                  <div className={__si.sFUB5WV} key={i}>
                    <span>{f.icon}</span><span>{f.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ HİKÂYE + EĞİTİM ═══════════════════════════════ */}
        <section className={__si.sYrHrxQ}>
          <div className={__si.snDcheP} style={{ display:'grid', gridTemplateColumns:'1fr 1fr' }}>
            <div>
              <div className={__si.sX7QzrI}>
                <div className={__si.sNnfgC7} />
                <span className={__si.szWfZB2}>{t.story_h2.toUpperCase()}</span>
              </div>
              <h2 className={__si.sGVkIn9}>{t.story_h2}</h2>
              {[t.p1, t.p2, t.p3].map((p,i) => (
                <p className={__si.sLX1k46} key={i} style={{ marginBottom: i < 2 ? '16px' : '0' }}>{p}</p>
              ))}
            </div>

            <div className={__si.sZL1i1A}>
              {/* Eğitim kartı */}
              <div className={__si.sYY6LEA}>
                <div className={__si.sJq0nET}>{t.edu_h2}</div>
                <div className={__si.s0bYBql}>
                  <div className={__si.smQtyC4}>🎓</div>
                  <div>
                    <div className={__si.sSuutDC}>Marmara {isEn ? 'University' : 'Üniversitesi'}</div>
                    <div className={__si.sbHjRrJ}>{isEn ? 'Computer Education & Instructional Technology' : 'Bilgisayar ve Öğretim Teknolojileri Eğitimi'}</div>
                    <div className={__si.srqgLcr}>
                      <span className={__si.sxn8UaB}>{isEn ? "Bachelor's Degree" : 'Lisans'}</span>
                      <span className={__si.sxxxRxf}>2009-2013</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2 kariyer kartı */}
              {[
                { ikon:'📚', renk:'#0369a1', tr:{ title:'IB Öğretmeni', sub:'5 yıl · Teknoloji Destekli Öğrenme', tag:'Eğitim' }, en:{ title:'IB Teacher', sub:'5 years · Technology-Assisted Learning', tag:'Education' } },
                { ikon:'🌐', renk:'#b04003', tr:{ title:'SEO & GEO Danışmanı', sub:'5 yıl · 150+ Marka · 14 Sektör', tag:'Günümüz' }, en:{ title:'SEO & GEO Consultant', sub:'5 years · 150+ Brands · 14 Sectors', tag:'Present' } },
              ].map((k,i) => {
                const d = isEn ? k.en : k.tr
                return (
                  <div className={__si.stfaXaI} key={i}>
                    <div className={__si.sMmbOah} style={{ borderRadius:'12px', background:`${k.renk}18`, border:`1px solid ${k.renk}25` }}>{k.ikon}</div>
                    <div className={__si.sY0oovq}>
                      <div className={__si.s4W7uxh}>{d.title}</div>
                      <div className={__si.sf1jVSw}>{d.sub}</div>
                    </div>
                    <span className={__si.stSa6LW} style={{ color:k.renk, borderRadius:'20px', background:`${k.renk}15`, border:`1px solid ${k.renk}28` }}>{d.tag}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ══ SAYILAR ════════════════════════════════════════ */}
        <section className={__si.sfPRANU} ref={statsRef}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sCco8xd}>{t.stats_h2}</div>
            <div className={__si.szmix9B} style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)' }}>
              {ISTATISTIKLER.map((s,i) => (
                <div className={__si.sYponN6} key={i}
                  onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow=`0 8px 24px ${s.renk}20` }}
                  onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none' }}>
                  <div className={__si.sS09bWF} style={{ color:s.renk, opacity:statsVisible?1:0, transform:statsVisible?'none':'translateY(8px)' }}>{s.rakam}</div>
                  <div className={__si.slX8pl2}>{isEn ? s.en : s.tr}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ GERÇEK SIRALAMA KANITI ═════════════════════════ */}
        <SiralamaKaniti isEn={isEn} arkaPlan="var(--bg)" />

        {/* ══ SONUÇLAR VE REFERANSLAR ═══════════════════════ */}
        <section className={__si.sYrHrxQ}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sAgVXxj}>
              <div className={__si.saOeAmr}>{isEn ? 'Proof of work' : 'Kanıtlar'}</div>
              <h2 className={__si.sJ2EopS}>{isEn ? 'Results and client references' : 'Sonuçlar ve müşteri referansları'}</h2>
              <p className={__si.spBoidL}>
                {isEn
                  ? 'Rather than taking my word for it, look at real Search Console data from projects I have worked on and at what clients say.'
                  : 'Benim anlattıklarım yerine, çalıştığım projelerin gerçek Search Console verilerine ve müşterilerin söylediklerine bakın.'}
              </p>
            </div>
            <div className={`kanit-grid ${__si.sZAcFvi}`} style={{ display:'grid', gridTemplateColumns:'repeat(2, minmax(0,1fr))' }}>
              <Link className={__si.sU4DWh5} href={isEn ? '/en/case-studies' : '/vakalar'}>
                <div className={__si.sKliK6d} style={{ position:'relative' }}>
                  <Image src="/images/vakalar/gsc-p3-6ay.webp" alt={isEn ? 'Search Console performance report from a client project' : 'Bir müşteri projesinin Search Console performans raporu'} fill sizes="(max-width: 768px) 100vw, 600px" style={{ objectFit:'cover', objectPosition:'top' }} />
                </div>
                <div className={__si.sE6CzBl}>
                  <div className={__si.sV3NoVC}>{isEn ? '13 projects · real Search Console data' : '13 proje · gerçek Search Console verisi'}</div>
                  <h3 className={__si.sv3YAGx}>{isEn ? 'Case studies' : 'Vaka çalışmaları'}</h3>
                  <p className={__si.sG6o5xs}>
                    {isEn
                      ? 'Clicks, impressions and average position before and after, with period comparisons. In one project, clicks over a six-month period rose from 12.5K to 125K compared with the previous period.'
                      : 'Tıklama, gösterim ve ortalama konumun önce ve sonrası, dönem karşılaştırmalarıyla. Bir projede 6 aylık dönemdeki tıklamalar, önceki döneme göre 12,5 binden 125 bine çıktı.'}
                  </p>
                  <span className={__si.sJcqP2x}>{isEn ? 'See the case studies →' : 'Vaka çalışmalarını incele →'}</span>
                </div>
              </Link>
              <Link className={__si.sU4DWh5} href={isEn ? '/en/testimonials' : '/referanslar'}>
                <div className={`kanit-logolar ${__si.sVQd516}`} style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)' }}>
                  {KANIT_LOGOLAR.map(l => (
                    <Image key={l} src={`/images/referanslar/${l}.png`} alt="" width={84} height={84} style={{ width:'100%', maxWidth:'72px', height:'auto' }} />
                  ))}
                </div>
                <div className={__si.sE6CzBl}>
                  <div className={__si.s8MxQC4}>{isEn ? '20 brands · client testimonials' : '20 marka · müşteri yorumları'}</div>
                  <h3 className={__si.sv3YAGx}>{isEn ? 'References' : 'Referanslar'}</h3>
                  <p className={__si.sG6o5xs}>
                    {isEn
                      ? 'The brands I have worked with, from e-commerce and healthcare to hospitality and local businesses, and what their teams say about the work.'
                      : 'E-ticaretten sağlığa, turizmden yerel işletmelere birlikte çalıştığım markalar ve ekiplerinin bu çalışma hakkında söyledikleri.'}
                  </p>
                  <span className={__si.sJcqP2x}>{isEn ? 'See all references →' : 'Tüm referansları gör →'}</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* ══ TİMELINE ═══════════════════════════════════════ */}
        <section className={__si.sYrHrxQ}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.s0yLcmt}>{t.timeline_h2}</h2>
            {/* buton şeridi */}
            <div className={__si.sTSurMx}>
              {timeline.map((item,i) => (
                <button className={__si.sWjPFhQ} key={i} onClick={() => setTlIdx(i)}
                  style={{ borderRight: i < timeline.length-1 ? '1px solid var(--border)' : 'none', background: tlIdx===i ? item.renk : 'var(--bg2)', color: tlIdx===i ? '#fff' : 'var(--text3)', fontWeight: tlIdx===i ? 700 : 400 }}>
                  <div className={__si.s3FvQam}>{item.ikon}</div>
                  <div className={__si.soZ0B0Y}>{item.yil}</div>
                </button>
              ))}
            </div>
            {/* detay kartı */}
            <div className={__si.sWKVv2X} key={tlIdx} style={{ borderRadius:'16px', border:`1px solid ${timeline[tlIdx].renk}35`, borderLeft:`4px solid ${timeline[tlIdx].renk}` }}>
              <div className={__si.s8qETCC}>
                <div className={__si.sHkruRD} style={{ background:`${timeline[tlIdx].renk}18` }}>{timeline[tlIdx].ikon}</div>
                <div className={__si.sY0oovq}>
                  <div className={__si.sNGgTxk}>
                    <h3 className={__si.sxWpRlm}>{timeline[tlIdx].baslik}</h3>
                    <span className={__si.s3VRncj} style={{ color:timeline[tlIdx].renk, borderRadius:'20px', background:`${timeline[tlIdx].renk}15`, border:`1px solid ${timeline[tlIdx].renk}28` }}>{timeline[tlIdx].yil}</span>
                  </div>
                  <div className={__si.s2wqU7j}>{timeline[tlIdx].alt}</div>
                  <p className={__si.sMOup63}>{timeline[tlIdx].detay}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ BECERİLER ═══════════════════════════════════════ */}
        <section className={__si.sKtMT6j}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.suj0LDD}>{t.skills_h2}</h2>
            {/* kategori tab'ları */}
            <div className={__si.s57iXxF}>
              {BECERILER.map((b,i) => (
                <button className={__si.seosHgs} key={i} onClick={() => setAktifSkill(i)}
                  style={{ borderRadius:'10px', border: aktifSkill===i ? 'none' : '1px solid var(--border)', background: aktifSkill===i ? b.renk : 'var(--bg2)', color: aktifSkill===i ? '#fff' : 'var(--text2)', fontWeight: aktifSkill===i ? 700 : 400 }}>
                  <span>{b.ikon}</span> {isEn ? b.en : b.tr}
                </button>
              ))}
            </div>
            <div className={__si.sZAcFvi} style={{ display:'grid', gridTemplateColumns:'1fr 1fr' }}>
              {/* Sol: seviye barı + diğerleri */}
              <div className={__si.sV6bxtO}>
                <div>
                  <div className={__si.sNUYqQJ}>
                    <span className={__si.s0gMpOT}>{isEn ? skill.en : skill.tr}</span>
                    <span className={__si.sQTK087} style={{ color:skill.renk }}>{skill.seviye}%</span>
                  </div>
                  <div className={__si.sveGsbg}>
                    <div className={__si.sauABKV} style={{ width:`${skill.seviye}%`, background:`linear-gradient(to right, ${skill.renk}cc, ${skill.renk})` }} />
                  </div>
                </div>
                <div>
                  <div className={__si.sjcxIRI}>{t.other}</div>
                  {BECERILER.filter((_,i) => i !== aktifSkill).map((b,i) => (
                    <div className={__si.scm5a5r} key={i}>
                      <span className={__si.sl2Z5nQ}>
                        <span>{b.ikon}</span> {isEn ? b.en : b.tr}
                      </span>
                      <div className={__si.s6TKv2Z}>
                        <div className={__si.sxaNGxx} style={{ width:`${b.seviye}%`, background:`${b.renk}70` }} />
                      </div>
                      <span className={__si.sEvqyZQ}>{b.seviye}%</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Sağ: madde listesi */}
              <div className={__si.soyWXn6}>
                <div className={__si.s37JNjf}>
                  <span className={__si.ss53BSR}>{skill.ikon}</span>
                  <span className={__si.sNUx8ci}>{t.capabilities}</span>
                </div>
                <div className={__si.sYg4ipO}>
                  {(isEn ? skill.liste.en : skill.liste.tr).map((item,i) => (
                    <div className={__si.s8tkwlj} key={i}
                      onMouseEnter={e => e.currentTarget.style.borderColor = skill.renk + '50'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                      <span className={__si.sMU9mql} style={{ background:skill.renk }} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ KARŞILAŞTIRMA TABLOSU ═══════════════════════════ */}
        <section className={__si.sYrHrxQ}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.suj0LDD}>{t.table_h2}</h2>
            <div className={__si.sGHyL5j}>
              <table className={__si.stGgHji}>
                <thead>
                  <tr className={__si.sZRVFcY}>
                    {karsilastirma.cols.map((col,i) => (
                      <th className={__si.sfYWWPK} key={i} style={{ color: i===2 ? 'var(--orange-acik)' : '#9a9a9a', width: i===0 ? '25%' : '37.5%' }}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {karsilastirma.rows.map((row,i) => (
                    <tr className={__si.sFa0rkJ} key={i} style={{ background: i%2===0 ? 'var(--bg2)' : 'var(--bg)' }}
                      onMouseEnter={e => e.currentTarget.style.background='rgba(232,86,10,0.04)'}
                      onMouseLeave={e => e.currentTarget.style.background=i%2===0?'var(--bg2)':'var(--bg)'}>
                      <td className={__si.sDqKblY}>{row[0]}</td>
                      <td className={__si.sUb0yJu}>{row[1]}</td>
                      <td className={__si.sxBdHsq}>
                        <span className={__si.sIpZYv3}>✓</span>{row[2]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ══ TESTİMONİALS SLIDER ══════════════════════════════ */}
        <section className={__si.sKtMT6j}>
          <div className={__si.sdMxFex}>
            <h2 className={__si.sx7BiHU}>{t.testimonials_h2}</h2>
            <div className={__si.sGn9oGW} style={{ position:'relative' }}>
              <div className={__si.smPBUyZ} style={{ position:'absolute', top:'20px' }}>&quot;</div>
              <p className={__si.sxYLQHK} style={{ position:'relative' }}>
                {isEn ? TESTIMONIALS[slideIdx].en : TESTIMONIALS[slideIdx].tr}
              </p>
              <div className={__si.sEUxEjF}>
                <div className={__si.ssmTp0V}>
                  <div className={__si.sS0NcjG}>{TESTIMONIALS[slideIdx].isim[0]}</div>
                  <div>
                    <div className={__si.s4W7uxh}>{TESTIMONIALS[slideIdx].isim}</div>
                    <div className={__si.sesqaFy}>{isEn ? TESTIMONIALS[slideIdx].unvan_en : TESTIMONIALS[slideIdx].unvan_tr}</div>
                  </div>
                </div>
                <span className={__si.sqVxXaX}>
                  {isEn ? TESTIMONIALS[slideIdx].sektor_en : TESTIMONIALS[slideIdx].sektor_tr}
                </span>
              </div>
            </div>
            {/* dots + prev/next */}
            <div className={__si.scaacRJ}>
              <button className={__si.scwmRfo} onClick={() => setSlideIdx(i => (i-1+TESTIMONIALS.length)%TESTIMONIALS.length)}>‹</button>
              <div className={__si.sxr1Q0x}>
                {TESTIMONIALS.map((_,i) => (
                  <button className={__si.sSQDAa1} key={i} onClick={() => setSlideIdx(i)} aria-label={`${isEn ? 'Slide' : 'Slayt'} ${i + 1}`}
                    style={{ width:slideIdx===i?'24px':'8px', background:slideIdx===i?'var(--orange)':'var(--border)' }} />
                ))}
              </div>
              <button className={__si.scwmRfo} onClick={() => setSlideIdx(i => (i+1)%TESTIMONIALS.length)}>›</button>
            </div>
            <div className={__si.saoHVfE}>
              <Link className={__si.sJcqP2x} href={isEn ? '/en/testimonials' : '/referanslar'}>{isEn ? 'Read all client testimonials →' : 'Tüm müşteri yorumlarını oku →'}</Link>
            </div>
          </div>
        </section>

        {/* ══ SSS ══════════════════════════════════════════════ */}
        <section className={__si.sYrHrxQ}>
          <div className={__si.st1GXny}>
            <h2 className={__si.s5mDhp1}>{t.faq_h2}</h2>
            <div className={__si.skFQ7HG}>
              {faqlar.map((f,i) => (
                <div className={__si.sYxiotP} key={i}
                  onMouseEnter={e => e.currentTarget.style.boxShadow='0 4px 16px rgba(0,0,0,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow='none'}>
                  <button className={__si.sMS5io1} onClick={() => setAktifFaq(aktifFaq===i ? null : i)}>
                    <span className={__si.sLHJFQ9}>{f.s}</span>
                    <span className={__si.sEtQ0t5} style={{ transform:aktifFaq===i?'rotate(45deg)':'none' }}>+</span>
                  </button>
                  {aktifFaq===i && (
                    <div className={__si.sPZ3B3S}>
                      <p className={__si.sBH7zJZ}>{f.c}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ CTA ══════════════════════════════════════════════ */}
        <section className={__si.s3O5qzh} style={{ position:'relative' }}>
          <div className={__si.s7RX92x} style={{ position:'absolute' }} />
          <div className={__si.sxxGtMd} style={{ position:'relative' }}>
            <div className={__si.sxzuw0p}>👋</div>
            <h2 className={__si.s8GQnxT}>{t.cta_h2}</h2>
            <p className={__si.spuQvbT}>{t.cta_p}</p>
            <Link className={__si.stJy9kr} href={isEn?'/en/contact':'/iletisim'}>{t.cta_btn}</Link>
            <div className={__si.srwYdhb}>
              {[
                isEn ? '✓ Free 30-min discovery call' : '✓ Ücretsiz 30 dk keşif görüşmesi',
                isEn ? '✓ Custom roadmap' : '✓ Özel büyüme yol haritası',
                isEn ? '✓ No commitment' : '✓ Yükümlülük yok',
              ].map((item,i) => <span className={__si.sux62N5} key={i}>{item}</span>)}
            </div>
          </div>
        </section>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns"] { grid-template-columns: minmax(0, 1fr) !important; gap: 24px !important; }
          section { padding-left: 16px !important; padding-right: 16px !important; }
          [style*="repeat(6,1fr)"] { grid-template-columns: repeat(3,1fr) !important; }
          .kanit-grid { grid-template-columns: minmax(0, 1fr) !important; }
          .kanit-logolar { grid-template-columns: repeat(4, 1fr) !important; aspect-ratio: auto !important; gap: 10px !important; padding: 16px !important; }
        }
      ` }} />
    </>
  )
}
