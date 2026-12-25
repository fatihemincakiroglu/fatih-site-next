import __si from '../styles/si/pages/seo-uzmani.module.css'
import Link from 'next/link';
import IlgiliRehberler from '../components/IlgiliRehberler';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';

const HIZMETLER = {
  tr: [
    { ikon: '🔍', baslik: 'SEO Danışmanlığı', aciklama: 'Veriye dayalı, işletmenize özel SEO stratejisi. Teknikten içeriğe, her katmanı kapsayan danışmanlık.' },
    { ikon: '⚙️', baslik: 'Teknik SEO Analizi', aciklama: '100+ kontrol noktası: crawl hataları, Core Web Vitals, indexleme, schema ve site mimarisi.' },
    { ikon: '✍️', baslik: 'İçerik Pazarlama', aciklama: 'Topical authority inşa eden, arama niyetiyle örtüşen, dönüşüm getiren içerik stratejisi.' },
    { ikon: '📈', baslik: 'Google Ads & Performans', aciklama: 'Organik+ücretli karma strateji. SEO verisiyle güçlendirilmiş anahtar kelime hedefleme.' },
    { ikon: '🔗', baslik: 'Backlink Stratejisi', aciklama: 'Editoryal linkler, dijital PR kampanyaları ve marka sinyalleriyle domain otoritesi inşası.' },
    { ikon: '📍', baslik: 'Yerel SEO', aciklama: 'Google Business Profile optimizasyonu ve yerel sıralamalar için şehir bazlı içerik stratejisi.' },
  ],
  en: [
    { ikon: '🔍', baslik: 'SEO Consulting', aciklama: 'Data-driven, custom SEO strategy for your business. Consulting that covers every layer from technical to content.' },
    { ikon: '⚙️', baslik: 'Technical SEO Audit', aciklama: '100+ checkpoints: crawl errors, Core Web Vitals, indexing, schema markup and site architecture.' },
    { ikon: '✍️', baslik: 'Content Marketing', aciklama: 'Content strategy that builds topical authority, aligns with search intent and drives conversions.' },
    { ikon: '📈', baslik: 'Google Ads & PPC', aciklama: 'Organic + paid hybrid strategy. Keyword targeting powered by real SEO data.' },
    { ikon: '🔗', baslik: 'Link Building', aciklama: 'Editorial links, digital PR campaigns and brand signals to build domain authority.' },
    { ikon: '📍', baslik: 'Local SEO', aciklama: 'Google Business Profile optimization and city-based content strategy for local rankings.' },
  ],
}

const SUREC = {
  tr: [
    { no: '01', baslik: 'Denetim & Analiz', aciklama: 'Sitenizin mevcut teknik durumunu, anahtar kelime pozisyonlarını, rakipleri ve büyüme fırsatlarını kapsamlı biçimde analiz ederim.' },
    { no: '02', baslik: 'Strateji Geliştirme', aciklama: 'Veriye ve sektör dinamiklerine dayalı, işletme hedeflerinizle hizalanmış özel SEO yol haritası oluştururum.' },
    { no: '03', baslik: 'Uygulama', aciklama: 'Teknik düzeltmeler, içerik üretimi ve backlink inşasını öncelik sırasına göre sistematik biçimde hayata geçiririm.' },
    { no: '04', baslik: 'Ölçüm & Optimizasyon', aciklama: 'Aylık raporlarla sonuçları paylaşır, algoritma değişikliklerine göre stratejiyi sürekli optimize ederim.' },
  ],
  en: [
    { no: '01', baslik: 'Audit & Analysis', aciklama: 'I comprehensively analyze your site\'s current technical state, keyword positions, competitors and growth opportunities.' },
    { no: '02', baslik: 'Strategy Development', aciklama: 'I build a custom SEO roadmap aligned with your business goals, grounded in data and industry dynamics.' },
    { no: '03', baslik: 'Implementation', aciklama: 'I systematically execute technical fixes, content production and link building in order of priority.' },
    { no: '04', baslik: 'Measurement & Optimization', aciklama: 'I share results through monthly reports and continuously optimize strategy based on algorithm changes.' },
  ],
}

const TABLOLAR = {
  tr: {
    karsilastirma: {
      baslik: 'SEO mu, Reklam mı?',
      sutunlar: ['Kriter', 'SEO (Organik)', 'Google Ads (Ücretli)'],
      satirlar: [
        ['Maliyet', 'Zaman yatırımı', 'Tıklama başına ücret'],
        ['Sürdürülebilirlik', '✅ Uzun vadeli', '⚠️ Bütçe bittikçe trafik biter'],
        ['Güvenilirlik', '✅ Yüksek (organik)', '⚠️ Düşük (reklam)'],
        ['Ölçeklenebilirlik', '✅ İçerik büyüdükçe artar', '⚠️ Bütçeyle sınırlı'],
        ['Sonuç Süresi', '3-6 ay', 'Anında'],
        ['ROI (Uzun vadede)', '✅ Çok yüksek', '⚠️ Orta'],
      ]
    },
    metrikler: {
      baslik: 'Takip Ettiğimiz Temel Metrikler',
      sutunlar: ['Metrik', 'Araç', 'Hedef'],
      satirlar: [
        ['Organik trafik', 'GA4 + GSC', 'Aylık %10-20 büyüme'],
        ['Anahtar kelime sıralaması', 'Ahrefs / SEMrush', 'Top 10 artışı'],
        ['Organik CTR', 'Search Console', '>%3-5'],
        ['Core Web Vitals', 'PageSpeed Insights', 'Yeşil bölge'],
        ['Backlink profili', 'Ahrefs', 'DR artışı'],
        ['Dönüşüm oranı', 'GA4', '>%2-3 organikten'],
      ]
    }
  },
  en: {
    karsilastirma: {
      baslik: 'SEO vs. Paid Ads',
      sutunlar: ['Criterion', 'SEO (Organic)', 'Google Ads (Paid)'],
      satirlar: [
        ['Cost', 'Time investment', 'Cost per click'],
        ['Sustainability', '✅ Long-term', '⚠️ Traffic stops when budget runs out'],
        ['Credibility', '✅ High (organic)', '⚠️ Lower (ad label)'],
        ['Scalability', '✅ Grows with content', '⚠️ Limited by budget'],
        ['Time to Results', '3-6 months', 'Immediate'],
        ['Long-term ROI', '✅ Very high', '⚠️ Medium'],
      ]
    },
    metrikler: {
      baslik: 'Core Metrics We Track',
      sutunlar: ['Metric', 'Tool', 'Target'],
      satirlar: [
        ['Organic traffic', 'GA4 + GSC', '10-20% monthly growth'],
        ['Keyword rankings', 'Ahrefs / SEMrush', 'Top 10 increases'],
        ['Organic CTR', 'Search Console', '>3-5%'],
        ['Core Web Vitals', 'PageSpeed Insights', 'Green zone'],
        ['Backlink profile', 'Ahrefs', 'DR improvement'],
        ['Conversion rate', 'GA4', '>2-3% from organic'],
      ]
    }
  }
}

const ISTATISTIKLER = [
  { rakam: '%68', etiket_tr: 'Online deneyim bir arama motoruyla başlar', etiket_en: 'Online experiences begin with a search engine' },
  { rakam: '%75', etiket_tr: 'Kullanıcı ikinci sayfaya hiç bakmaz', etiket_en: 'Users never look at the second page' },
  { rakam: '3.5x', etiket_tr: 'Organik lead ücretliye göre daha ucuz', etiket_en: 'Organic leads cost less than paid' },
  { rakam: '%300', etiket_tr: 'Ortalama organik trafik büyümesi (6 ay)', etiket_en: 'Avg. organic traffic growth in 6 months' },
]

const FAQS = {
  tr: [
    { s: 'SEO sonuçları ne zaman görülür?', c: 'Teknik iyileştirmeler 4-8 haftada etkisini gösterir. Anlamlı sıralama yükselişleri 3-4 ayda başlar; kalıcı büyüme 6-12 ay perspektifinde değerlendirilmelidir.' },
    { s: 'Aylık ne kadar yatırım gerekli?', c: 'Projenin kapsamına, sektörünüze ve rekabet düzeyine göre değişir. İlk görüşmede sitenizi analiz edip özel teklif hazırlarım.' },
    { s: 'Garanti var mı?', c: 'Google sıralama garantisi veren hiçbir ajans veya danışman dürüst değildir. Ben ölçülebilir ilerleme, şeffaf raporlama ve veri odaklı strateji taahhüt ederim.' },
    { s: 'Mevcut sitem varken SEO\'ya başlayabilir miyim?', c: 'Evet, mevcut site yapısına en az müdahaleyle maksimum iyileştirme sağlayan bir yaklaşım benimsiyorum. İlk adım kapsamlı bir teknik ve içerik denetimidir.' },
  ],
  en: [
    { s: 'When do SEO results appear?', c: 'Technical improvements show impact within 4-8 weeks. Meaningful ranking improvements start at 3-4 months; sustainable growth should be evaluated on a 6-12 month horizon.' },
    { s: 'How much monthly investment is needed?', c: 'It varies based on your project scope, industry and competition level. In the initial call, I analyze your site and prepare a custom proposal.' },
    { s: 'Is there a guarantee?', c: 'Any agency or consultant that guarantees Google rankings is not being honest. I commit to measurable progress, transparent reporting and data-driven strategy.' },
    { s: 'Can I start SEO with my existing site?', c: 'Yes, I take an approach that maximizes improvement with minimal disruption to your existing site structure. The first step is a comprehensive technical and content audit.' },
  ],
}

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktifFaq, setAktifFaq] = useState(null)
  const [aktifTab, setAktifTab] = useState('karsilastirma')

  const t = isEn ? {
    badge: 'SEO CONSULTING',
    h1: 'Rank Higher, Grow Faster',
    h1b: 'SEO Consulting',
    subtitle: 'Data-Driven SEO Strategies That Deliver Real Results',
    hero_desc: 'I help businesses across e-commerce, SaaS, healthcare and more achieve sustainable organic growth through technical SEO, content strategy and authority building.',
    btn1: 'Get a Free Audit →',
    btn2: 'View Case Studies',
    why_badge: 'WHY SEO',
    why_h2: 'Why SEO Matters for Your Business',
    why_desc: 'In 2025, 68% of all online experiences begin with a search engine. Organic search drives more than 50% of trackable web traffic. Yet most businesses are invisible on the first page. That\'s the opportunity.',
    why_points: [
      '🎯 The top 3 results capture over 75% of all clicks',
      '📊 Organic traffic converts 3x better than paid on average',
      '⏱️ Unlike ads, SEO results compound over time',
      '🔒 First-page rankings build lasting brand credibility',
    ],
    hizmetler_h2: 'Our Services',
    teknik_h2: 'Technical SEO Audit',
    teknik_desc: 'A slow, broken or poorly structured site can never rank, no matter how good the content is. My technical SEO process starts with a deep crawl and ends with a prioritized action plan.',
    teknik_liste: [
      'Crawl error detection and resolution',
      'Core Web Vitals optimization (LCP, INP, CLS)',
      'Site architecture and URL structure review',
      'Schema markup implementation',
      'Internal linking audit and optimization',
      'Mobile-first indexing compliance',
      'Duplicate content and canonical tag management',
      'Page speed optimization (sub-2.5s LCP target)',
    ],
    anahtar_h3: 'Keyword Research & Strategy',
    rakip_h3: 'Competitor Analysis',
    backlink_h3: 'Link Building',
    onpage_h3: 'On-Page Optimization',
    yerel_h3: 'Local SEO Solutions',
    icerik_h2: 'Content Marketing',
    icerik_desc: 'Content is the engine of SEO. But not all content ranks. I build content architectures that establish topical authority, match search intent at every funnel stage, and convert visitors into leads.',
    icerik_liste: [
      'Pillar-cluster content architecture',
      'Search intent mapping for every target keyword',
      'E-E-A-T-optimized long-form content',
      'Content gap analysis vs. competitors',
      'Existing content audit and refresh strategy',
      'Editorial calendar and production workflow',
    ],
    surec_h2: 'My Process',
    tablo_h2: 'Data & Comparisons',
    stats_h2: 'The Numbers Behind SEO',
    faq_h2: 'FAQ',
    cta_h2: 'Get Your Free SEO Audit',
    cta_desc: 'I\'ll analyze your site, identify top opportunities, and show you exactly what\'s holding your rankings back, no strings attached.',
    cta_btn: 'Book a Free Call →',
    breadcrumb: ['Home', 'Services', 'SEO Consulting'],
  } : {
    badge: 'SEO DANIŞMANLIĞI',
    h1: 'İstanbul',
    h1b: 'SEO Uzmanı',
    subtitle: 'Organik Trafiği Artırın, Müşteriye Dönüştürün',
    hero_desc: 'E-ticaret, SaaS, sağlık ve daha birçok sektördeki işletmelerin teknik SEO, içerik stratejisi ve otorite inşasıyla sürdürülebilir organik büyüme elde etmesine yardım ediyorum.',
    btn1: 'Ücretsiz Analiz Al →',
    btn2: 'Vaka Çalışmaları',
    why_badge: 'NEDEN SEO',
    why_h2: 'Neden SEO\'ya İhtiyacınız Var?',
    why_desc: '2025\'te tüm online deneyimlerin %68\'i bir arama motoruyla başlıyor. Organik arama, takip edilebilir web trafiğinin %50\'sinden fazlasını oluşturuyor. Ancak işletmelerin büyük çoğunluğu ilk sayfada görünmüyor. İşte bu, bir fırsat.',
    why_points: [
      '🎯 İlk 3 sonuç tüm tıklamaların %75\'ini alır',
      '📊 Organik trafik, ücretliye göre ortalama 3x daha yüksek dönüşüm sağlar',
      '⏱️ Reklamların aksine, SEO sonuçları zamanla birikir',
      '🔒 İlk sayfa sıralamaları kalıcı marka güvenilirliği inşa eder',
    ],
    hizmetler_h2: 'Sunduğumuz Hizmetler',
    teknik_h2: 'Teknik SEO Analizi',
    teknik_desc: 'Yavaş, kırık veya kötü yapılandırılmış bir site ne kadar iyi içerik olursa olsun sıralamaya giremez. Teknik SEO sürecim derin bir taramayla başlar, önceliklendirilmiş aksiyon planıyla biter.',
    teknik_liste: [
      'Crawl hatalarının tespiti ve çözümü',
      'Core Web Vitals optimizasyonu (LCP, INP, CLS)',
      'Site mimarisi ve URL yapısı incelemesi',
      'Schema markup implementasyonu',
      'İç linkleme denetimi ve optimizasyonu',
      'Mobil öncelikli indexleme uyumluluğu',
      'Duplicate content ve canonical tag yönetimi',
      'Sayfa hızı optimizasyonu (2.5s altı LCP hedefi)',
    ],
    anahtar_h3: 'Anahtar Kelime Araştırması',
    rakip_h3: 'Rakip Analizi',
    backlink_h3: 'Backlink Stratejisi',
    onpage_h3: 'Sayfa İçi Optimizasyon',
    yerel_h3: 'Yerel SEO (Local SEO)',
    icerik_h2: 'İçerik Pazarlama Stratejisi',
    icerik_desc: 'İçerik, SEO\'nun motorudur. Ama her içerik sıralamaya girmez. Topical authority kuran, huninin her aşamasında arama niyetiyle örtüşen ve ziyaretçileri potansiyel müşteriye dönüştüren içerik mimarileri oluşturuyorum.',
    icerik_liste: [
      'Pillar-cluster içerik mimarisi',
      'Her hedef kelime için arama niyeti haritalama',
      'E-E-A-T odaklı uzun formlu içerik üretimi',
      'Rakiplere göre içerik boşluğu analizi',
      'Mevcut içerik denetimi ve güncelleme stratejisi',
      'Editorial takvim ve üretim iş akışı',
    ],
    surec_h2: 'SEO Süreci Nasıl İşler?',
    tablo_h2: 'Veri & Karşılaştırmalar',
    stats_h2: 'SEO\'nun Arkasındaki Rakamlar',
    faq_h2: 'Sık Sorulan Sorular',
    cta_h2: 'Ücretsiz SEO Analizi Alın',
    cta_desc: 'Sitenizi analiz edip en büyük fırsatları tespit edeceğim ve sıralamalarınızı geri tutan engelleri net biçimde göstereceğim, hiçbir yükümlülük olmadan.',
    cta_btn: 'Ücretsiz Görüşme Başlat →',
    breadcrumb: ['Ana Sayfa', 'Hizmetler', 'SEO Uzmanı'],
  }

  const hizmetler = isEn ? HIZMETLER.en : HIZMETLER.tr
  const surec = isEn ? SUREC.en : SUREC.tr
  const faqlar = isEn ? FAQS.en : FAQS.tr
  const tablo = isEn ? TABLOLAR.en : TABLOLAR.tr

  return (
    <>
      <Head>
        <title>{isEn ? 'SEO Consulting Services | Fatih Emin Çakıroğlu' : 'İstanbul SEO Uzmanı | Fatih Emin Çakıroğlu'}</title>
        <meta name="description" content={isEn ? 'Data-driven SEO consulting with technical audits, content strategy and link building. Build sustainable organic growth and lasting Google rankings.' : 'Teknik SEO denetimi, içerik stratejisi ve backlink inşasıyla veriye dayalı SEO danışmanlığı. Sürdürülebilir organik büyüme için görüşelim.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/seo-consulting' : 'https://fatihemincakiroglu.com/seo-uzmani'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"Service","name":isEn?"SEO Consulting":"SEO Danışmanlığı","provider":{"@id":"https://fatihemincakiroglu.com/#person"},"areaServed":"TR","url":`https://fatihemincakiroglu.com${isEn?'/en/seo-consulting':'/seo-uzmani'}`,"description":isEn?"Technical SEO, content strategy and link building consulting.":"Teknik SEO, içerik stratejisi ve backlink danışmanlığı."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqlar.map(f=>({  "@type":"Question","name":f.s,"acceptedAnswer":{"@type":"Answer","text":f.c}}))}) }} />
      </Head>

      <div className={__si.slfxj13}>

        {/* ─── BREADCRUMB ─── */}
        <div className={__si.swm5nIU}>
          <div className={__si.s2Ax4pw}>
            <Link className={__si.srq4xF1} href={isEn ? "/en" : "/"}>{t.breadcrumb[0]}</Link>
            <span className={__si.swK1RP6}>›</span>
            <Link className={__si.srq4xF1} href={isEn ? '/en/services' : '/hizmetler'}>{t.breadcrumb[1]}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumb[2]}</span>
          </div>
        </div>

        {/* ─── HERO ─── */}
        <section className={__si.ssxxt0y} style={{ position: 'relative' }}>
          {/* Background grid pattern */}
          <div className={__si.sTOMlII} style={{ position: 'absolute' }} />
          
          <div className={__si.sGP8Nxh} style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 400px' }}>
            <div>
              <div className={__si.s3sqgxt}>
                {t.badge}
              </div>

              <h1 className={__si.s0meOLx}>
                <span className={__si.svSk8dm}>{t.h1}</span>{' '}
                <span className={__si.s702a9c}>{t.h1b}</span>
              </h1>
              <p className={__si.sey2bYE}>{t.subtitle}</p>
              <p className={__si.s3XGwWJ}>{t.hero_desc}</p>

              <div className={__si.sRpnaax}>
                <Link className={__si.sfxLFYb} href={isEn ? '/en/contact' : '/iletisim'}>
                  {t.btn1}
                </Link>
                <Link className={__si.sHk2cTR} href={isEn ? '/en/case-studies' : '/vakalar'}>
                  {t.btn2}
                </Link>
              </div>
            </div>

            {/* Stats cards */}
            <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {ISTATISTIKLER.map((s, i) => (
                <div className={__si.sEH1we8} key={i}>
                  <div className={__si.sLEHB7R}>{s.rakam}</div>
                  <div className={__si.sxtPbRP}>{isEn ? s.etiket_en : s.etiket_tr}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── NEDEN SEO ─── */}
        <section className={__si.sswmZxx}>
          <div className={__si.swj1Pn6}>
            <div className={__si.scdRzL9} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <div className={__si.sX7QzrI}>
                  <div className={__si.sARuLxF} />
                  <span className={__si.suoKjFY}>{t.why_badge}</span>
                </div>
                <h2 className={__si.s1nkW58}>{t.why_h2}</h2>
                <p className={__si.sfsWjCd}>{t.why_desc}</p>
                <div className={__si.spK6kjG}>
                  {t.why_points.map((p, i) => (
                    <div className={__si.sbcsnwF} key={i}>
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              {/* Funnel visual */}
              <div className={__si.sqSVjjh}>
                <div className={__si.ss4F2v0}>
                  {isEn ? 'SEARCH FUNNEL' : 'ARAMA HUNISI'}
                </div>
                {[
                  { label: isEn ? 'Awareness' : 'Farkındalık', sublabel: isEn ? 'Informational queries' : 'Bilgilendirici sorgular', pct: '100%', color: '#fef3c7', textColor: '#78350f', w: '100%' },
                  { label: isEn ? 'Consideration' : 'Değerlendirme', sublabel: isEn ? 'Commercial queries' : 'Ticari sorgular', pct: '45%', color: '#fed7aa', textColor: '#7c2d12', w: '80%' },
                  { label: isEn ? 'Decision' : 'Karar', sublabel: isEn ? 'Transactional queries' : 'İşlemsel sorgular', pct: '15%', color: '#fca5a5', textColor: '#7f1d1d', w: '55%' },
                  { label: isEn ? 'Conversion' : 'Dönüşüm', sublabel: isEn ? 'Purchase / Contact' : 'Satın alma / İletişim', pct: '3-5%', color: '#86efac', textColor: '#14532d', w: '35%' },
                ].map((f, i) => (
                  <div className={__si.saRzEY7} key={i} style={{ width: f.w }}>
                    <div className={__si.sAyv99p} style={{ background: f.color }}>
                      <div>
                        <div className={__si.sx65ikM} style={{ color: f.textColor }}>{f.label}</div>
                        <div className={__si.sxxyaQ1} style={{ color: f.textColor }}>{f.sublabel}</div>
                      </div>
                      <div className={__si.sFoBA9h} style={{ color: f.textColor }}>{f.pct}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── HİZMETLER ─── */}
        <section className={__si.sBmDvPW}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sA6Wf3M}>
              <h2 className={__si.sbpZrCt}>{t.hizmetler_h2}</h2>
            </div>
            <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {hizmetler.map((h, i) => (
                <div className={__si.stglaDC} key={i}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
                  <div className={__si.sc54qjx}>{h.ikon}</div>
                  <h3 className={__si.sKFn5jn}>{h.baslik}</h3>
                  <p className={__si.sAtTliM}>{h.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── TEKNİK SEO DEEP DIVE ─── */}
        <section className={__si.ss46Qtk}>
          <div className={__si.she2QvH} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            <div>
              <h2 className={__si.skAyxlN}>{t.teknik_h2}</h2>
              <p className={__si.sUwm7v0}>{t.teknik_desc}</p>
              <ul className={__si.smFDxnw}>
                {t.teknik_liste.map((item, i) => (
                  <li className={__si.sKlHAtg} key={i}>
                    <span className={__si.s7KHvHX}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={__si.sN8Zyj1}>
              {/* H3 sub-sections */}
              {[
                { h3: t.anahtar_h3, icerik: isEn
                  ? 'Every strategy starts with finding the right keywords, not just high-volume terms, but queries your ideal customer actually types at each stage of their journey. I use a combination of Ahrefs, SEMrush and Search Console data to build a keyword map that drives real business results.'
                  : 'Her strateji doğru anahtar kelimeleri bulmakla başlar: yalnızca yüksek hacimli terimler değil, ideal müşterinizin yolculuğunun her aşamasında gerçekten yazdığı sorgular. Gerçek iş sonuçları yaratan bir anahtar kelime haritası oluşturmak için Ahrefs, SEMrush ve Search Console verilerini birleştiriyorum.' },
                { h3: t.rakip_h3, icerik: isEn
                  ? 'Understanding what\'s working for your competitors is as important as knowing your own site. I analyze competitor keyword gaps, backlink profiles, content strategies and SERP feature visibility to identify actionable opportunities you can act on immediately.'
                  : 'Rakiplerinizde neyin işe yaradığını anlamak, kendi sitenizi bilmek kadar önemlidir. Anında harekete geçebileceğiniz fırsatlar belirlemek için rakiplerin anahtar kelime boşluklarını, backlink profillerini, içerik stratejilerini ve SERP özellik görünürlüklerini analiz ediyorum.' },
                { h3: t.backlink_h3, icerik: isEn
                  ? 'Links are still one of the top 3 ranking factors. But quality beats quantity every time. I focus on earning editorial backlinks from relevant, authoritative sources through digital PR, original research and content that journalists and bloggers want to cite.'
                  : 'Backlinkler hâlâ en iyi 3 sıralama faktöründen biri. Ama kalite, her zaman miktarı geçer. Dijital PR, özgün araştırma ve gazetecilerle blog yazarlarının atıfta bulunmak istediği içerikler aracılığıyla ilgili, otoriter kaynaklardan editoryal backlinkler kazanmaya odaklanıyorum.' },
              ].map((item, i) => (
                <div className={__si.sYBKck7} key={i}>
                  <h3 className={__si.sjvdIOu}>
                    <span className={__si.stYD2dx} />
                    {item.h3}
                  </h3>
                  <p className={__si.sx8klp4}>{item.icerik}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── İÇERİK PAZARLAMA ─── */}
        <section className={__si.s7HpLBS}>
          <div className={__si.swj1Pn6}>
            <div className={__si.scdRzL9} style={{ display: 'grid', gridTemplateColumns: '400px 1fr' }}>
              <div>
                <h2 className={__si.s2HaDUm}>{t.icerik_h2}</h2>
                <p className={__si.s1INxFB}>{t.icerik_desc}</p>
                <Link className={__si.s9bSD4M} href={isEn ? '/en/content-strategy' : '/icerik'}>
                  {isEn ? 'Content Strategy Details →' : 'İçerik Stratejisi Detayları →'}
                </Link>
              </div>
              <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                {t.icerik_liste.map((item, i) => (
                  <div className={__si.shjpfxo} key={i}>
                    <span className={__si.sHDUxQY}>→</span>
                    <span className={__si.sUUa2us}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── SÜREÇ ─── */}
        <section className={__si.ss46Qtk}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.s5xa3Ss}>{t.surec_h2}</h2>
            <div className={__si.sABL2xK} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', position: 'relative' }}>
              {/* Connector line */}
              <div className={__si.sPx5kJt} style={{ position: 'absolute', top: '48px' }} />
              {surec.map((s, i) => (
                <div className={__si.symFZF8} key={i} style={{ position: 'relative' }}>
                  <div className={__si.sWJdJ22} style={{ borderRadius: '50%', background: i % 2 === 0 ? 'var(--orange)' : '#fff', border: i % 2 === 0 ? 'none' : '2px solid var(--orange)' }}>
                    <span className={__si.sq2T7s4} style={{ color: i % 2 === 0 ? '#fff' : 'var(--orange)' }}>{s.no}</span>
                  </div>
                  <h3 className={__si.sAcLdKF}>{s.baslik}</h3>
                  <p className={__si.sjTKrKs}>{s.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── TABLOLAR ─── */}
        <section className={__si.sBmDvPW}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.swEaxBQ}>{t.tablo_h2}</h2>
            
            {/* Tab switcher */}
            <div className={__si.s0LRCy6}>
              {['karsilastirma', 'metrikler'].map(tab => (
                <button key={tab} onClick={() => setAktifTab(tab)} style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: aktifTab === tab ? 'var(--orange)' : '#fff', color: aktifTab === tab ? '#fff' : '#555', fontWeight: 600, fontSize: '14px', fontFamily: 'var(--font-body)', border: aktifTab === tab ? 'none' : '1px solid #eee', transition: 'all 0.15s' }}>
                  {aktifTab === tab || tab === 'karsilastirma' ? tablo.karsilastirma.baslik : tablo.metrikler.baslik}
                  {tab === 'karsilastirma' ? tablo.karsilastirma.baslik : tablo.metrikler.baslik}
                </button>
              ))}
            </div>

            {/* Table */}
            {['karsilastirma', 'metrikler'].map(tabKey => {
              const tabData = tablo[tabKey]
              return aktifTab === tabKey && (
                <div className={__si.sxxNVuY} key={tabKey}>
                  <div className={__si.smH6yp4}>
                    <table className={__si.stGgHji}>
                      <thead>
                        <tr className={__si.sdwxShD}>
                          {tabData.sutunlar.map((s, i) => (
                            <th className={__si.sKnBOIb} key={i} style={{ color: i === 0 ? '#aaa' : 'var(--orange-acik)' }}>{s}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tabData.satirlar.map((satir, i) => (
                          <tr className={__si.saOtRYi} key={i} style={{ background: i % 2 === 0 ? '#fff' : '#faf9f7' }}>
                            {satir.map((h, j) => (
                              <td className={__si.s6hcKsI} key={j} style={{ color: j === 0 ? '#111' : '#555', fontWeight: j === 0 ? 700 : 400 }}>{h}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ─── YEREL SEO ─── */}
        <section className={__si.s0lAcab}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sxKmqgA} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <h3 className={__si.s5PMCdW}>
                  <span className={__si.sNxTA9H} />
                  {t.yerel_h3}
                </h3>
                <p className={__si.sJEsFhG}>
                  {isEn
                    ? 'Local SEO is essential for businesses that serve specific geographic areas. Whether you have one location or dozens, appearing in Google\'s local pack drives foot traffic, calls and qualified leads.'
                    : 'Yerel SEO, belirli coğrafi bölgelere hizmet veren işletmeler için kritiktir. Bir konumunuz olsun ya da onlarca, Google\'ın yerel paketinde görünmek ziyaretçi, arama ve nitelikli potansiyel müşteri sağlar.'}
                </p>
                <div className={__si.sYg4ipO}>
                  {(isEn ? [
                    'Google Business Profile complete optimization',
                    'City and district based landing pages',
                    'NAP consistency across all directories',
                    'Local review management strategy',
                    'Local backlink and citation building',
                  ] : [
                    'Google Business Profile tam optimizasyonu',
                    'Şehir ve ilçe bazlı açılış sayfaları',
                    'Tüm rehberlerde NAP tutarlılığı',
                    'Yerel yorum yönetim stratejisi',
                    'Yerel backlink ve citation inşası',
                  ]).map((item, i) => (
                    <div className={__si.sCa43s2} key={i}>
                      <span className={__si.ssf8IK3}>✓</span> {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className={__si.sgIBUKr}>
                <div className={__si.shYVcIl}>GOOGLE LOCAL PACK</div>
                {[
                  { isim: isEn ? 'Your Business' : 'İşletmeniz', puan: '4.9 ★', mesafe: '0.3 km', ac: true },
                  { isim: isEn ? 'Competitor A' : 'Rakip A', puan: '4.2 ★', mesafe: '0.5 km', ac: false },
                  { isim: isEn ? 'Competitor B' : 'Rakip B', puan: '3.8 ★', mesafe: '0.8 km', ac: false },
                ].map((b, i) => (
                  <div className={__si.s3pNw9x} key={i} style={{ borderRadius: '8px', background: i === 0 ? 'rgba(232,86,10,0.06)' : 'transparent', border: i === 0 ? '1px solid rgba(232,86,10,0.2)' : '1px solid transparent' }}>
                    <div className={__si.sKZAW0h} style={{ background: i === 0 ? 'var(--orange)' : '#e5e5e5', color: i === 0 ? '#fff' : '#aaa' }}>{i + 1}</div>
                    <div className={__si.sY0oovq}>
                      <div className={__si.sG9bqgr}>{b.isim}</div>
                      <div className={__si.sOHiymg}>{b.puan} · {b.mesafe}</div>
                    </div>
                    {i === 0 && <span className={__si.srdhLxm}>TOP</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── SSS ─── */}
        <section className={__si.sBmDvPW}>
          <div className={__si.sdMxFex}>
            <h2 className={__si.sxdZa6n}>{t.faq_h2}</h2>
            <div className={__si.skFQ7HG}>
              {faqlar.map((f, i) => (
                <div className={__si.sxxjbIJ} key={i}>
                  <button className={__si.sV9bBq4} onClick={() => setAktifFaq(aktifFaq === i ? null : i)}>
                    <span className={__si.sh9ZZqv}>{f.s}</span>
                    <span className={__si.saxKsKF} style={{ transform: aktifFaq === i ? 'rotate(45deg)' : 'none' }}>+</span>
                  </button>
                  {aktifFaq === i && (
                    <div className={__si.sZg3iB6}>
                      <p className={__si.sZxTv1c}>{f.c}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* İlgili rehberler (components/IlgiliRehberler.js) */}
        <IlgiliRehberler sluglar={['anahtar-kelime-arastirmasi', 'teknik-seo', 'yerel-seo', 'site-tasima-seo', 'e-ticaret-seo', 'seo-raporlama']} isEn={isEn} stil={{ padding: '56px 16px 24px' }} />
        {/* ─── CTA ─── */}
        <section className={__si.s2R8lyW} style={{ position: 'relative' }}>
          <div className={__si.sMtN8Zy} style={{ position: 'absolute' }} />
          <div className={__si.sxxB5dc} style={{ position: 'relative' }}>
            <div className={__si.supj00m}>🚀</div>
            <h2 className={__si.s0MuSuJ}>{t.cta_h2}</h2>
            <p className={__si.s9LwNkC}>{t.cta_desc}</p>
            <div className={__si.svlngFU}>
              <Link className={__si.sdjA0rx} href={isEn ? '/en/contact' : '/iletisim'}>
                {t.cta_btn}
              </Link>
              <Link className={__si.scwb5rW} href={isEn ? '/en/case-studies' : '/vakalar'}>
                {isEn ? 'View Results →' : 'Sonuçları Gör →'}
              </Link>
            </div>
            <p className={__si.stXES4Q}>
              {isEn ? '✓ No commitment · ✓ 30-minute call · ✓ Custom roadmap' : '✓ Yükümlülük yok · ✓ 30 dakika görüşme · ✓ Özel yol haritası'}
            </p>
          </div>
        </section>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          section > div { grid-template-columns: minmax(0, 1fr) !important; gap: 32px !important; }
          section { padding-left: 16px !important; padding-right: 16px !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          section > div { grid-template-columns: 1fr 1fr !important; }
        }
      ` }} />
    </>
  )
}
