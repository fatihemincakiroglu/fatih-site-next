import __si from '../styles/si/pages/index.module.css'
import { enYol } from '../lib/en-sluglar'
import Head from 'next/head'
import Link from 'next/link'
import BrandMark, { BRANDS } from '../components/BrandMark'
import SiralamaKaniti, { KANIT } from '../components/SiralamaKaniti'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/router'

// ── Düzeltme: EN linkleri doğru URL'e işaret ediyor ──
const HIZMET_TABS = {
  tr: [
    { id: 'seo', label: 'SEO & GEO', ikon: '🔍', aciklama: 'Temel prensibimiz; Google rehberliğinde web sitenizin en iyi SEO performansını elde etmesidir. Kapsamlı teknik denetim ve doğal büyüme stratejisiyle sürdürülebilir sonuçlar sağlıyorum.', link: '/seo-uzmani', linkLabel: 'SEO Hizmetleri →', grafik: { oncesi: { aylik: '2.4K', keyword: '38' }, sonrasi: { aylik: '18.2K', keyword: '486', ai: '91%' } } },
    { id: 'icerik', label: 'İçerik Stratejisi', ikon: '✍️', aciklama: 'Arama niyetine oturan, topical authority inşa eden, dönüşüm getiren içerik üretimi. E-E-A-T odaklı içerik mimarisiyle organik görünürlüğünüzü kalıcı olarak artırın.', link: '/icerik', linkLabel: 'İçerik Hizmetleri →', grafik: { oncesi: { aylik: '1.1K', keyword: '22' }, sonrasi: { aylik: '9.8K', keyword: '312', ai: '78%' } } },
    { id: 'geo', label: 'GEO & AI SEO', ikon: '🤖', aciklama: 'ChatGPT, Perplexity, Google AI Overview ve diğer yapay zekâ arama motorlarında kaynak olarak görünün. LLM optimizasyonuyla markanızı geleceğin aramalarına hazırlayın.', link: '/geo-uzmani', linkLabel: 'GEO Hizmetleri →', grafik: { oncesi: { aylik: '800', keyword: '15' }, sonrasi: { aylik: '7.2K', keyword: '198', ai: '95%' } } },
    { id: 'backlink', label: 'Backlink & PR', ikon: '🔗', aciklama: 'Editoryal link, yayın ilişkileri ve marka sinyalleriyle domain otoritenizi güçlendirin. Sürdürülebilir link profili inşa ederek rekabetçi sıralamalarda kalıcı yer kazanın.', link: '/backlink', linkLabel: 'Backlink Hizmetleri →', grafik: { oncesi: { aylik: '3.2K', keyword: '56' }, sonrasi: { aylik: '14.5K', keyword: '389', ai: '85%' } } },
  ],
  en: [
    { id: 'seo', label: 'SEO & GEO', ikon: '🔍', aciklama: 'My core principle is to achieve the best SEO performance for your website guided by Google. I deliver sustainable results through comprehensive technical audits and natural growth strategies.', link: '/en/seo-consulting', linkLabel: 'SEO Services →', grafik: { oncesi: { aylik: '2.4K', keyword: '38' }, sonrasi: { aylik: '18.2K', keyword: '486', ai: '91%' } } },
    { id: 'icerik', label: 'Content Strategy', ikon: '✍️', aciklama: 'Content production aligned with search intent, building topical authority and driving conversions. Permanently improve your organic visibility with E-E-A-T focused content architecture.', link: '/en/content-strategy', linkLabel: 'Content Services →', grafik: { oncesi: { aylik: '1.1K', keyword: '22' }, sonrasi: { aylik: '9.8K', keyword: '312', ai: '78%' } } },
    { id: 'geo', label: 'GEO & AI SEO', ikon: '🤖', aciklama: 'Get cited as a source in ChatGPT, Perplexity, Google AI Overview and other AI search engines. Prepare your brand for the future of search with LLM optimization.', link: '/en/geo-consulting', linkLabel: 'GEO Services →', grafik: { oncesi: { aylik: '800', keyword: '15' }, sonrasi: { aylik: '7.2K', keyword: '198', ai: '95%' } } },
    { id: 'backlink', label: 'Backlink & PR', ikon: '🔗', aciklama: 'Strengthen your domain authority with editorial links, publishing relationships and brand signals. Build a sustainable link profile and earn lasting positions in competitive rankings.', link: '/en/backlink-digital-pr', linkLabel: 'Backlink Services →', grafik: { oncesi: { aylik: '3.2K', keyword: '56' }, sonrasi: { aylik: '14.5K', keyword: '389', ai: '85%' } } },
  ]
}

const MUSTERILER = [
  { tr: 'İstihdam & Kariyer', en: 'Recruitment & Career' },
  { tr: 'E-Ticaret', en: 'E-Commerce' },
  { tr: 'Gayrimenkul', en: 'Real Estate' },
  { tr: 'Havacılık', en: 'Aviation' },
  { tr: 'Seyahat & Bilet', en: 'Travel & Ticketing' },
  { tr: 'Fintech & Kripto', en: 'Fintech & Crypto' },
  { tr: 'Moda & Yaşam', en: 'Fashion & Lifestyle' },
  { tr: 'Sigorta', en: 'Insurance' },
  { tr: 'Sosyal & Medya', en: 'Social & Media' },
  { tr: 'Haber & Dijital Medya', en: 'News & Digital Media' },
]

// ── Düzeltme: sirket alanı eklendi ──
const REFERANSLAR = [
  { yorum_tr: 'İhtiyaçlarımızı anlayan ve bunları güçlü bir anlatımla somutlaştıran yaklaşımdan çok memnunuz. Markamızın ruhunu bu kadar kısa sürede kavrayıp her aşamada yanımızda olması, bu iş birliğini bizim için çok kıymetli kılıyor.', yorum_en: 'We are very satisfied with the approach to understanding our needs and bringing them to life with compelling narratives. Grasping the essence of our brand so quickly and being with us at every stage makes this collaboration extremely valuable for us.', isim: 'Mehmet A.', unvan: 'Sr. SEO Team Lead', sirket: 'Trendyol', sektor_tr: 'E-Ticaret', sektor_en: 'E-Commerce' },
  { yorum_tr: '2023 yılında SEO çalışmalarımızı emanet ettik. Her daim kendi SEO departmanımız gibi çalışmayı başardılar. Bu yolda birlikte yürümesinden çok mutluyuz.', yorum_en: 'We entrusted our SEO operations in 2023. They always worked like our own SEO department. We are very happy to walk this path together.', isim: 'Çiğdem E.', unvan: 'Manager | Marketing | Digital', sirket: 'Papara', sektor_tr: 'Fintech & Kripto', sektor_en: 'Fintech & Crypto' },
  { yorum_tr: 'SEO ajansının operasyonel olarak ekip arkadaşlarımız gibi çalışması bizim için büyük avantaj sağlamakta.', yorum_en: 'The SEO agency working operationally like our own team members provides us with a great advantage.', isim: 'Ezgi K.', unvan: 'CMO', sirket: 'Kariyer.net', sektor_tr: 'İstihdam & Kariyer', sektor_en: 'Recruitment & Career' },
  { yorum_tr: 'Sağlık sektöründeki dijital varlığımızı sıfırdan inşa etti. Online randevu sistemimiz hasta memnuniyetini artırdı. Her adımda yanımızda olan güvenilir bir ekip.', yorum_en: 'Built our digital presence in the healthcare sector from scratch. Our online appointment system increased patient satisfaction. A reliable team with us every step of the way.', isim: 'Dr. Ayşe M.', unvan: 'CEO', sirket: 'MedGroup', sektor_tr: 'Sağlık', sektor_en: 'Healthcare' },
  { yorum_tr: 'Organik ve Google Discover trafiğindeki sürdürülebilir büyüme ile sıralamayı 2. sıraya taşıdık. Doğru ekibe iş teslim ettiğinizde trafik artıyor.', yorum_en: 'With sustainable growth in organic and Google Discover traffic, we moved to 2nd position in rankings. When you hand the work to the right team, traffic increases.', isim: 'Emre K.', unvan: 'Chairperson', sirket: 'Medyascope', sektor_tr: 'Haber & Dijital Medya', sektor_en: 'News & Digital Media' },
]

// Slug'lar lib/content-index.js -> YAYINDAKI_BLOG_SLUGS ile birebir eşleşmeli;
// aksi hâlde anasayfadan 404'e link verilir. (Önceki liste bu yüzden kırıktı.)
const BLOG_YAZILARI = [
  { no: '01', baslik_tr: 'Core Web Vitals 2026 Rehberi ile LCP, INP ve CLS Optimizasyonu', baslik_en: 'Core Web Vitals 2026, the Complete LCP, INP and CLS Optimization Guide', yazar: 'Fatih Emin Çakıroğlu', sure: '12 dk', sure_en: '12 min', slug: 'core-web-vitals-2025' },
  { no: '02', baslik_tr: 'SEO Ajansı Nasıl Seçilir? Kriterler ve Türkiye\'den Örnekler', baslik_en: 'How to Choose an SEO Agency, Criteria and Examples from Turkey', yazar: 'Fatih Emin Çakıroğlu', sure: '19 dk', sure_en: '9 min', slug: 'seo-ajansi-nasil-secilir' },
  { no: '03', baslik_tr: 'Türkiye\'nin En İyi 15 SEO Ajansı (2026 Güncel)', baslik_en: 'Turkey\'s Best 15 SEO Agencies (Updated 2026)', yazar: 'Fatih Emin Çakıroğlu', sure: '11 dk', sure_en: '11 min', slug: 'turkiye-en-iyi-15-seo-ajansi-2026' },
  { no: '04', baslik_tr: 'Türkiye\'nin En İyi 10 SEO Ajansı - 2027 Ocak', baslik_en: 'Turkey\'s Best 10 SEO Agencies - January 2027', yazar: 'Fatih Emin Çakıroğlu', sure: '10 dk', sure_en: '10 min', slug: 'turkiye-en-iyi-10-seo-ajansi-2026' },
]

const VAKALAR = [
  {
    no: '01',
    sektor_tr: 'E-Ticaret', sektor_en: 'E-Commerce',
    baslik_tr: 'Organik trafiği 7.6x\'e çıkardık', baslik_en: 'Scaled organic traffic 7.6x',
    aciklama_tr: '6 ay içinde aylık 2.4K → 18.2K oturum. Teknik SEO + içerik mimarisi.',
    aciklama_en: '2.4K → 18.2K monthly sessions in 6 months. Technical SEO + content architecture.',
    metrik: '+660%', metrik_label_tr: 'Organik büyüme', metrik_label_en: 'Organic growth',
    renk: '#b04003', bg: '#fff7ed',
    ikon: '🛍️',
  },
  {
    no: '02',
    sektor_tr: 'Fintech & Kripto', sektor_en: 'Fintech & Crypto',
    baslik_tr: 'AI Overview\'da #1 kaynak', baslik_en: '#1 source in AI Overview',
    aciklama_tr: 'GEO optimizasyonuyla ChatGPT ve Perplexity\'de düzenli alıntı. Marka bilinirliği 3x arttı.',
    aciklama_en: 'Regular citations in ChatGPT and Perplexity via GEO optimization. Brand awareness tripled.',
    metrik: '95%', metrik_label_tr: 'AI görünürlük skoru', metrik_label_en: 'AI visibility score',
    renk: '#7c3aed', bg: '#f5f3ff',
    ikon: '🤖',
  },
  {
    no: '03',
    sektor_tr: 'Haber & Dijital Medya', sektor_en: 'News & Digital Media',
    baslik_tr: 'Google Discover\'da 2. sıra', baslik_en: '2nd position on Google Discover',
    aciklama_tr: 'İçerik stratejisi ve E-E-A-T güçlendirmesiyle Google Discover trafiği 4 ayda 5x arttı.',
    aciklama_en: 'Google Discover traffic grew 5x in 4 months via content strategy and E-E-A-T signals.',
    metrik: '+420%', metrik_label_tr: 'Discover trafiği', metrik_label_en: 'Discover traffic',
    renk: '#0891b2', bg: '#ecfeff',
    ikon: '📰',
  },
]

const SUREC_ADIMLARI = {
  tr: [
    { no: '01', baslik: 'Derin Analiz', aciklama: 'Site denetimi, rakip analizi, keyword fırsatları. Neyin işe yarayıp yaramadığını veriyle ortaya koyuyorum.', ikon: '🔬' },
    { no: '02', baslik: 'Özel Strateji', aciklama: 'Sektörünüze, hedef kitlenize ve bütçenize özel SEO & GEO yol haritası. Genel şablonlar yok.', ikon: '🗺️' },
    { no: '03', baslik: 'Uygulama', aciklama: 'Teknik düzeltmeler, içerik üretimi, link inşası, hepsini koordineli yürütüyorum.', ikon: '⚙️' },
    { no: '04', baslik: 'Ölçüm & Büyüme', aciklama: 'Aylık raporlar, GSC + GA4 entegrasyonu, sürekli optimizasyon. Sürpriz yok, şeffaf iletişim.', ikon: '📈' },
  ],
  en: [
    { no: '01', baslik: 'Deep Analysis', aciklama: 'Site audit, competitor analysis, keyword opportunities. I reveal what works and what doesn\'t with data.', ikon: '🔬' },
    { no: '02', baslik: 'Custom Strategy', aciklama: 'An SEO & GEO roadmap tailored to your sector, target audience, and budget. No generic templates.', ikon: '🗺️' },
    { no: '03', baslik: 'Execution', aciklama: 'Technical fixes, content production, link building, all coordinated by me.', ikon: '⚙️' },
    { no: '04', baslik: 'Measure & Grow', aciklama: 'Monthly reports, GSC + GA4 integration, continuous optimization. No surprises, transparent communication.', ikon: '📈' },
  ],
}

const SEKTORLER = {
  tr: [
    { id: 'eticaret', label: 'E-Ticaret', ikon: '🛍️', link: '/vakalar', ipucu: 'Ürün sayfası SEO, kategori mimarisi, Google Shopping entegrasyonu' },
    { id: 'fintech', label: 'Fintech & Kripto', ikon: '💳', link: '/vakalar', ipucu: 'Otorite inşası, YMYL içerik stratejisi, GEO optimizasyonu' },
    { id: 'medya', label: 'Haber & Medya', ikon: '📰', link: '/vakalar', ipucu: 'Google Discover, haber SEO, E-E-A-T sinyalleri' },
    { id: 'gayrimenkul', label: 'Gayrimenkul', ikon: '🏠', link: '/vakalar', ipucu: 'Lokal SEO, uzun kuyruk keyword stratejisi, içerik mimarisi' },
    { id: 'turizm', label: 'Seyahat & Turizm', ikon: '✈️', link: '/vakalar', ipucu: 'Sezonsal SEO, çok dilli içerik, GEO görünürlük' },
    { id: 'diger', label: 'Diğer Sektörler', ikon: '🔍', link: '/iletisim', ipucu: 'Sektörünüze özel strateji için iletişime geçin' },
  ],
  en: [
    { id: 'eticaret', label: 'E-Commerce', ikon: '🛍️', link: '/en/case-studies', ipucu: 'Product page SEO, category architecture, Google Shopping integration' },
    { id: 'fintech', label: 'Fintech & Crypto', ikon: '💳', link: '/en/case-studies', ipucu: 'Authority building, YMYL content strategy, GEO optimization' },
    { id: 'medya', label: 'News & Media', ikon: '📰', link: '/en/case-studies', ipucu: 'Google Discover, news SEO, E-E-A-T signals' },
    { id: 'gayrimenkul', label: 'Real Estate', ikon: '🏠', link: '/en/case-studies', ipucu: 'Local SEO, long-tail keyword strategy, content architecture' },
    { id: 'turizm', label: 'Travel & Tourism', ikon: '✈️', link: '/en/case-studies', ipucu: 'Seasonal SEO, multilingual content, GEO visibility' },
    { id: 'diger', label: 'Other Sectors', ikon: '🔍', link: '/en/contact', ipucu: 'Contact us for a strategy tailored to your sector' },
  ],
}

const SAYISAL_SONUCLAR = {
  tr: [
    { sayi: 150, suffix: '+', label: 'Marka', alt: 'danışmanlık verilen', ikon: '🏢', renk: '#b04003' },
    { sayi: 312, suffix: '%', label: 'Ortalama büyüme', alt: 'organik trafik artışı', ikon: '📈', renk: '#7c3aed' },
    { sayi: 14, suffix: '', label: 'Sektör', alt: 'farklı sektör deneyimi', ikon: '🌐', renk: '#0891b2' },
    { sayi: 8, suffix: '+', label: 'Yıl', alt: 'SEO & dijital deneyim', ikon: '⚡', renk: '#15803d' },
  ],
  en: [
    { sayi: 150, suffix: '+', label: 'Brands', alt: 'consulting experience', ikon: '🏢', renk: '#b04003' },
    { sayi: 312, suffix: '%', label: 'Avg. growth', alt: 'organic traffic increase', ikon: '📈', renk: '#7c3aed' },
    { sayi: 14, suffix: '', label: 'Sectors', alt: 'cross-industry experience', ikon: '🌐', renk: '#0891b2' },
    { sayi: 8, suffix: '+', label: 'Years', alt: 'SEO & digital experience', ikon: '⚡', renk: '#15803d' },
  ],
}

const FAQ_SORULAR = {
  tr: [
    { soru: 'Kaç ayda sonuç alırım?', cevap: 'Teknik düzeltmeler ve hızlı kazanımlar genellikle 4-8 haftada görünür. Organik trafik büyümesi ise rekabete göre değişmekle birlikte 3-6 ayda belirginleşir. Gerçekçi beklentiler ve net kilometre taşları için ilk görüşmede sizi bilgilendiriyorum.' },
    { soru: 'Fiyatlandırma nasıl?', cevap: 'Proje kapsamına göre aylık retainer veya proje bazlı modelle çalışıyorum. Detaylı fiyatlandırma için /fiyatlandirma sayfasını ziyaret edebilir ya da doğrudan iletişime geçebilirsiniz.' },
    { soru: 'GEO ve SEO arasındaki fark nedir?', cevap: 'SEO, Google gibi geleneksel arama motorlarında görünürlüğü artırmayı hedefler. GEO (Generative Engine Optimization) ise ChatGPT, Perplexity ve Google AI Overview gibi yapay zekâ tabanlı arama sistemlerinde kaynak olarak görünmenizi sağlar. İkisi birbirini tamamlar.' },
    { soru: 'Tek bir hizmet mi almak zorundayım?', cevap: 'Hayır. İhtiyacınıza göre yalnızca teknik SEO, yalnızca içerik stratejisi ya da tüm hizmetleri kapsayan bütünsel bir paket alabilirsiniz. İlk görüşmede ihtiyacınızı birlikte değerlendiriyoruz.' },
    { soru: 'Ajanslarla mı, bağımsız danışmanla mı çalışmalıyım?', cevap: 'Bağımsız danışman olarak doğrudan sizinle çalışıyorum, ara katmanlar yok. Bu sayede hızlı karar alınıyor, iletişim şeffaf kalıyor ve bütçeniz gereksiz genel giderlere gitmeden işe yatırılıyor.' },
    { soru: 'Raporlama nasıl ilerliyor?', cevap: 'Her ay GA4 + GSC verilerine dayalı detaylı rapor paylaşıyorum. Trafik, sıralama hareketleri, dönüşüm verileri ve bir sonraki ayın öncelikleri hepsini şeffaf biçimde sunuyorum.' },
  ],
  en: [
    { soru: 'How soon will I see results?', cevap: 'Technical fixes and quick wins are typically visible within 4-8 weeks. Organic traffic growth becomes more significant in 3-6 months, depending on competition. I set realistic expectations and clear milestones in our first meeting.' },
    { soru: 'How does pricing work?', cevap: 'I work on a monthly retainer or project-based model depending on scope. Visit the /pricing page or get in touch directly for detailed pricing.' },
    { soru: 'What is the difference between GEO and SEO?', cevap: 'SEO aims to improve visibility in traditional search engines like Google. GEO (Generative Engine Optimization) makes you appear as a source in AI-based search systems like ChatGPT, Perplexity and Google AI Overview. The two complement each other.' },
    { soru: 'Do I have to buy a single service?', cevap: 'No. Depending on your needs, you can choose only technical SEO, only content strategy, or a comprehensive package covering all services. We assess your needs together in the first meeting.' },
    { soru: 'Agency vs. independent consultant?', cevap: 'As an independent consultant, I work directly with you, with no intermediary layers. This means faster decisions, transparent communication, and your budget goes into the work rather than overhead.' },
    { soru: 'How does reporting work?', cevap: 'I share a detailed report based on GA4 + GSC data every month. Traffic, ranking movements, conversion data, and next month\'s priorities, all presented transparently.' },
  ],
}

// ── Animasyonlu sayaç hook'u ──
function useCounter(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

// ── SEO/GEO REHBERİ: 27 başlıklık kapsamlı içerik (her biri H2) ──
const GUIDE_SECTIONS = [
  { id: 'seo-geo-birlikte', type: 'text',
    tr: { h2: "SEO ve GEO Neden Birlikte Ele Alınmalı?", body: [
      "Klasik SEO, arama motoru sonuç sayfalarında organik sıralama elde etmeyi hedeflerken; GEO (Generative Engine Optimization), içeriklerin yapay zekâ tarafından üretilen yanıtlarda kaynak olarak alıntılanmasını amaçlar. Bu iki disiplin birbirinin alternatifi değil, tamamlayıcısıdır.",
      "Bir markanın hem Google'ın klasik sonuçlarında hem de ChatGPT, Perplexity veya Google AI Overview'ın yanıt kaynaklarında görünmesi için SEO ve GEO çalışmalarının eşgüdümlü yürütülmesi gerekir. Danışmanlığımda bu iki alanı ayrı projeler olarak değil, tek bir görünürlük stratejisinin parçaları olarak yönetiyorum.",
    ]},
    en: { h2: "Why SEO and GEO Should Be Handled Together", body: [
      "Classic SEO aims to rank in search engine results pages, while GEO (Generative Engine Optimization) aims to get your content cited as a source inside AI-generated answers. These two disciplines aren't alternatives; they're complementary.",
      "For a brand to appear both in Google's classic results and in the source list of answers from ChatGPT, Perplexity or Google AI Overview, SEO and GEO work needs to move together. I manage both as one coordinated visibility strategy, not two separate projects.",
    ]}},
  { id: 'teknik-seo-temel', type: 'text',
    tr: { h2: "Teknik SEO Neden Her Şeyin Temelidir?", body: [
      "En güçlü içerik stratejisi bile, arama motorları ve yapay zekâ botları tarafından sağlıklı bir şekilde taranamayan bir sitede sonuç vermez. Teknik SEO; sunucu yanıt süreleri, URL yapısı, yönlendirmeler ve tarama bütçesi gibi görünmeyen ama belirleyici katmanları kapsar.",
      "Bir projeye başlarken önceliğim, sitenin teknik sağlığını tam kapsamlı bir denetimle ortaya çıkarmaktır. İçerik ve otorite çalışmaları, sağlam bir teknik temel olmadan beklenen etkiyi göstermez.",
    ]},
    en: { h2: "Why Technical SEO Is the Foundation of Everything", body: [
      "Even the strongest content strategy underperforms on a site that search engines and AI bots can't crawl properly. Technical SEO covers the invisible but decisive layers: server response times, URL structure, redirects and crawl budget.",
      "At the start of any engagement, my priority is a full technical audit to surface the site's actual health. Content and authority work simply won't deliver their expected impact without a solid technical foundation underneath.",
    ]}},
  { id: 'site-hizi-cwv', type: 'text',
    tr: { h2: "Site Hızı ve Core Web Vitals Neden Önemli?", body: [
      "Core Web Vitals (LCP, INP ve CLS) hem kullanıcı deneyimini hem de Google'ın sıralama algoritmasını doğrudan etkiler. Yavaş açılan, sayfa içinde beklenmedik kaymalar yaşanan bir site, hem ziyaretçiyi hem de arama motorunu kaybettirir.",
      "Site hızı optimizasyonunu görüntü sıkıştırma, gereksiz script temizliği ve önbellekleme stratejileriyle birlikte ele alıyorum; amaç sadece skor yükseltmek değil, gerçek kullanıcı deneyimini iyileştirmektir.",
    ]},
    en: { h2: "Why Site Speed and Core Web Vitals Matter", body: [
      "Core Web Vitals (LCP, INP and CLS) directly affect both user experience and Google's ranking algorithm. A slow-loading site with unexpected layout shifts loses both visitors and search engine favor.",
      "I approach speed optimization holistically (image compression, script cleanup and caching strategy together) because the goal isn't a higher lab score, it's a genuinely better experience for real users.",
    ]}},
  { id: 'taranabilirlik', type: 'text',
    tr: { h2: "Taranabilirlik ve İndeksleme Nasıl Yönetilir?", body: [
      "Bir sayfanın var olması, arama motorunun onu bulup doğru şekilde indekslemesi anlamına gelmez. Crawl bütçesinin verimli kullanılması, gereksiz parametreli URL'lerin temizlenmesi ve iç link mimarisinin doğru kurulması, büyük sitelerde özellikle kritik hale gelir.",
      "XML sitemap'lerin güncel tutulması, robots.txt kurallarının doğru yazılması ve canonical etiketlerin tutarlılığı, indekslenme sorunlarının çoğunu önler.",
    ]},
    en: { h2: "Managing Crawlability and Indexing", body: [
      "A page existing doesn't mean a search engine finds and indexes it correctly. Efficient use of crawl budget, cleaning up unnecessary parameterized URLs and a solid internal linking structure become especially critical on larger sites.",
      "Keeping XML sitemaps current, writing correct robots.txt rules and maintaining canonical tag consistency prevents most indexing problems before they start.",
    ]}},
  { id: 'structured-data', type: 'text',
    tr: { h2: "Structured Data ve Schema Markup Ne İşe Yarar?", body: [
      "Schema markup, sayfanızdaki bilgiyi arama motorlarına ve yapay zekâ sistemlerine makine tarafından okunabilir bir formatta sunar. Ürün, makale, kurum veya kişi şeması doğru uygulandığında, desteklenen türlerde zengin sonuçlara (rich snippet) uygunluk sağlar ve AI sistemlerinin içeriği doğru bağlamda yorumlamasına yardımcı olur.",
    ]},
    en: { h2: "What Structured Data and Schema Markup Do for You", body: [
      "Schema markup presents your page's information to search engines and AI systems in a machine-readable format. Correctly implemented Product, Article, Organization or Person schema can make supported pages eligible for rich results and helps AI systems interpret your content in the right context.",
    ]}},
  { id: 'icerik-stratejisi', type: 'text',
    tr: { h2: "İçerik Stratejisi Nasıl Kurulur?", body: [
      "Nitelikli içerik, önce arama niyetinin doğru sınıflandırılmasıyla başlar: bilgi arayan, karşılaştırma yapan ve satın almaya hazır kullanıcıya farklı içerik biçimleri gerekir. Ardından her içerik parçası, o niyete en doğrudan yanıtı verecek şekilde kurgulanır.",
      "İçerik takvimini rastgele konu listeleri üzerine değil, sektörünüzdeki gerçek arama davranışı verisine dayanarak oluşturuyorum.",
    ]},
    en: { h2: "How a Content Strategy Is Built", body: [
      "Quality content starts with correctly classifying search intent: users looking for information, comparing options and ready to buy each need a different content format. Every piece is then built to answer that specific intent as directly as possible.",
      "I build the content calendar not from a random topic list, but from real search behavior data specific to your industry.",
    ]}},
  { id: 'topical-authority', type: 'text',
    tr: { h2: "Topical Authority ve Pillar-Cluster Modeli", body: [
      "Tek bir konuda dağınık, birbirinden bağımsız yazılar yerine; bir ana konuyu (pillar) çevresinde birbirine iç linklerle bağlı alt başlıklardan (cluster) oluşan bir içerik mimarisi kurmak, hem kullanıcı hem de arama motoru için konudaki uzmanlığınızı somutlaştırır.",
    ]},
    en: { h2: "Topical Authority and the Pillar-Cluster Model", body: [
      "Instead of scattered, disconnected articles on one subject, building a content architecture with a central pillar page linked to supporting cluster articles makes your topical expertise concrete for both users and search engines.",
    ]}},
  { id: 'eeat', type: 'text',
    tr: { h2: "E-E-A-T Sinyalleri İçeriğe Nasıl Yansır?", body: [
      "Deneyim, Uzmanlık, Otoriterlik ve Güvenilirlik (E-E-A-T), Google'ın kaliteli içeriği değerlendirirken baktığı temel sinyallerdir. Yazar bilgisinin açık olması, kaynakların doğrulanabilir olması ve içerikte gerçek deneyime dayalı detayların yer alması bu sinyalleri güçlendirir.",
      "Bu prensipleri sadece metin düzeyinde değil, site genelindeki iletişim bilgileri, referanslar ve güncelleme sıklığı gibi unsurlarla da destekliyorum.",
    ]},
    en: { h2: "How E-E-A-T Signals Show Up in Content", body: [
      "Experience, Expertise, Authoritativeness and Trustworthiness (E-E-A-T) are the core signals Google uses to evaluate content quality. Clear author information, verifiable sources and genuinely experience-based detail all strengthen these signals.",
      "I reinforce these principles not just at the text level, but through site-wide elements like clear contact information, testimonials and a consistent update cadence.",
    ]}},
  { id: 'anahtar-kelime', type: 'text',
    tr: { h2: "Anahtar Kelime Araştırması Nasıl Yapılır?", body: [
      "Yüksek hacimli ama düşük dönüşüm potansiyeli olan kelimeler yerine, arama niyetiyle işletmenizin ticari hedefleri arasında gerçek bir örtüşme olan kelimeleri önceliklendiriyorum. Uzun kuyruk (long-tail) fırsatlar, genellikle rekabetin düşük olduğu ama dönüşüm oranının yüksek olduğu alanlardır.",
    ]},
    en: { h2: "How Keyword Research Is Done", body: [
      "Rather than chasing high-volume keywords with low conversion potential, I prioritize terms where search intent genuinely overlaps with your business goals. Long-tail opportunities are usually where competition is lower but conversion rates are higher.",
    ]}},
  { id: 'rakip-analizi', type: 'text',
    tr: { h2: "Rakip ve Sektör Analizi Neden Gerekli?", body: [
      "Sektörünüzdeki en görünür oyuncuların hangi anahtar kelimelerde ve hangi içerik formatlarında öne çıktığını anlamak, sizin için gerçekçi ve hızlı sonuç veren fırsat alanlarını netleştirir. Bu analiz, aynı zamanda içerik boşluklarını da gözler önüne serer.",
    ]},
    en: { h2: "Why Competitor and Market Analysis Matters", body: [
      "Understanding which keywords and content formats the most visible players in your industry rank for clarifies realistic, faster-win opportunities for your own site. This analysis also surfaces content gaps worth filling.",
    ]}},
  { id: 'seo-tablo', type: 'table',
    tr: { h2: "SEO Çalışmalarının Markanıza Katkısı", body: [
      "Organik trafik tek başına sadece bir sayıdır. Nitelikli görünürlük, arama niyetiyle örtüşen sonuçlar demektir, yani sadece ziyaret eden değil, dönüşen bir kitle. Bu görünürlük pratikte şu şekilde inşa edilir:",
    ]},
    en: { h2: "What SEO Work Delivers for Your Brand", body: [
      "Organic traffic alone is just a number. Qualified visibility means results that match real search intent: visitors who convert, not just visit. Here is how that visibility is built in practice:",
    ]}},
  { id: 'geo-nedir', type: 'text',
    tr: { h2: "GEO (Generative Engine Optimization) Nedir?", body: [
      "GEO, içeriğinizin yapay zekâ destekli yanıt motorları (ChatGPT, Perplexity, Google Gemini, Google AI Overview) tarafından anlaşılabilir, taranabilir ve kaynak olarak gösterilebilir hale getirilmesidir. Klasik SERP sıralamasından farklı olarak, GEO'nun ölçütü tıklama değil, yanıt içinde alıntılanma sıklığıdır.",
    ]},
    en: { h2: "What Is GEO (Generative Engine Optimization)?", body: [
      "GEO is the practice of making your content understandable, crawlable and citable by AI-driven answer engines like ChatGPT, Perplexity, Google Gemini and Google AI Overview. Unlike classic SERP ranking, GEO's success metric isn't clicks; it's citation frequency inside generated answers.",
    ]}},
  { id: 'ai-yanit-motoru', type: 'text',
    tr: { h2: "Yapay Zekâ Yanıt Motorlarında Kaynak Olmak", body: [
      "AI Overview, ChatGPT veya Perplexity yanıtlarında güvenilir bir kaynak olarak gösterilmek, tek başına tıklamayla satın alınamayacak bir otorite kazandırır. Kullanıcı sizin sitenize hiç gelmeden de markanızla tanışabilir; bu da marka bilinirliğinin yeni bir kanalıdır.",
    ]},
    en: { h2: "Becoming a Cited Source in AI Answer Engines", body: [
      "Being cited as a trusted source inside AI Overview, ChatGPT or Perplexity answers builds authority that clicks alone cannot buy. A user can discover your brand without ever visiting your site. That is a new channel for brand awareness in itself.",
    ]}},
  { id: 'llms-txt', type: 'text',
    tr: { h2: "LLMs.txt ve Yeni Teknik Standartlar", body: [
      "LLMs.txt, sitenizin içeriğini büyük dil modelleri için özetleyen, henüz gelişmekte olan bir standarttır. Robots.txt geleneksel arama botlarına yönelikken, LLMs.txt yapay zekâ sistemlerinin sitenizi doğru bağlamda kavramasına yardımcı olur. Projelerimde bu dosyayı, sitenin gerçek yapısını yansıtacak şekilde güncel tutuyorum.",
    ]},
    en: { h2: "LLMs.txt and Emerging Technical Standards", body: [
      "LLMs.txt is an emerging standard that summarizes your site's content specifically for large language models. While robots.txt targets traditional search bots, LLMs.txt helps AI systems grasp your site in the right context. On my projects, I keep this file current and aligned with the site's real structure.",
    ]}},
  { id: 'ai-overview', type: 'text',
    tr: { h2: "AI Overview'da Görünürlük Nasıl Kazanılır?", body: [
      "Google'ın AI Overview özelliği, kullanıcı sorgusuna doğrudan bir özet yanıt sunar ve bu yanıtın kaynağı olarak sınırlı sayıda site seçilir. Bu seçime girebilmek için içeriğin, soruyu net ve kanıtlanabilir bir şekilde yanıtlaması, güncel verilerle desteklenmesi gerekir.",
    ]},
    en: { h2: "How to Earn Visibility in AI Overview", body: [
      "Google's AI Overview feature gives users a direct summary answer, citing only a limited number of sources. To be selected, content needs to answer the question clearly and verifiably, backed by current, accurate data.",
    ]}},
  { id: 'soru-cevap-format', type: 'text',
    tr: { h2: "Soru-Cevap Formatında İçerik Neden Alıntılanır?", body: [
      "Yapay zekâ sistemleri, net bir soruya net bir cevap veren blokları daha kolay ayrıştırır ve alıntılar. Bu nedenle sayfalarımda uzun paragraflar yerine, konunun alt başlıklarını doğrudan soru cümleleriyle kurup her birine odaklı bir yanıt veriyorum, tam da bu bölümde uyguladığım format gibi.",
    ]},
    en: { h2: "Why Q&A-Formatted Content Gets Cited More", body: [
      "AI systems parse and cite blocks that answer a clear question with a clear answer far more easily. That's why I structure subheadings as direct questions with focused answers rather than long, undifferentiated paragraphs, exactly the format you're reading in this section.",
    ]}},
  { id: 'geo-kazanim', type: 'list',
    tr: { h2: "GEO ve AI Görünürlüğü Markanıza Ne Kazandırır?", body: [
      "Arama alışkanlıkları, yazılı sorgulardan sohbet temelli ve doğrudan yanıt odaklı etkileşime kayıyor. GEO çalışması, markanızı yapay zekâ sistemleri tarafından taranabilir, anlaşılabilir ve alıntılanabilir hale getirir:",
    ]},
    en: { h2: "What GEO and AI Visibility Bring to Your Brand", body: [
      "Search habits are shifting from typed queries to conversational, answer-first interactions. GEO work makes your brand crawlable, understandable and citable by AI systems:",
    ]}},
  { id: 'entity-otorite', type: 'text',
    tr: { h2: "Entity Otoritesi ve Knowledge Graph Tutarlılığı", body: [
      "Arama motorları ve AI sistemleri markanızı bir 'entity' (varlık) olarak tanımlar; adınızın, hizmetlerinizin ve ilişkili kavramların farklı platformlarda tutarlı şekilde geçmesi bu tanımı güçlendirir. Knowledge Graph'ta tutarlı bir varlık olmak, hem klasik aramada hem de AI yanıtlarında güven puanınızı yükseltir.",
    ]},
    en: { h2: "Entity Authority and Knowledge Graph Consistency", body: [
      "Search engines and AI systems identify your brand as an 'entity', and consistent mentions of your name, services and related concepts across platforms strengthen that identity. Being a consistent entity in the Knowledge Graph raises your trust score in both classic search and AI answers.",
    ]}},
  { id: 'backlink-pr', type: 'text',
    tr: { h2: "Backlink ve Dijital PR'ın Rolü", body: [
      "Kaliteli ve konu ile ilişkili sitelerden gelen backlinkler, arama motorları tarafından bir güven oyu olarak değerlendirilir. Rastgele link biriktirmek yerine, editoryal bağlamda doğal olarak kazanılan bağlantılar ve dijital PR çalışmaları, uzun vadede daha kalıcı bir otorite inşa eder.",
    ]},
    en: { h2: "The Role of Backlinks and Digital PR", body: [
      "Backlinks from quality, topically relevant sites are treated by search engines as a vote of trust. Rather than collecting links at random, naturally earned editorial mentions and digital PR work build far more durable authority over time.",
    ]}},
  { id: 'marka-bahsi', type: 'text',
    tr: { h2: "Marka Bahsetmeleri (Mentions) Neden Değerlidir?", body: [
      "Bir bağlantı içermese bile, markanızın güvenilir kaynaklarda ve tartışma platformlarında olumlu bağlamda anılması, hem klasik algoritmalar hem de AI sistemleri için bir sinyaldir. Yapay zekâ modelleri, yanıt üretirken gerçek kullanıcı tartışmalarının geçtiği platformlardan da veri toplar.",
    ]},
    en: { h2: "Why Brand Mentions Matter, Even Without a Link", body: [
      "Even without a hyperlink, your brand being mentioned positively on trusted sites and discussion platforms is a signal to both classic algorithms and AI systems. AI models draw on real user discussions across platforms when generating answers.",
    ]}},
  { id: 'kullanici-deneyimi', type: 'text',
    tr: { h2: "Kullanıcı Deneyimi ve Dönüşüm Optimizasyonu", body: [
      "Görünürlük tek başına yeterli değildir; siteye gelen ziyaretçinin aradığını hızlıca bulup bir eyleme (form doldurma, arama, satın alma) yönelmesi gerekir. Mobil uyum, sayfa hızı ve sade bir dönüşüm akışı, aynı trafikten daha fazla nitelikli talep üretmenin en doğrudan yoludur.",
    ]},
    en: { h2: "User Experience and Conversion Optimization", body: [
      "Visibility alone isn't enough; a visitor needs to quickly find what they're looking for and move toward an action (filling a form, searching, buying). Mobile responsiveness, page speed and a simplified conversion flow are the most direct way to generate more qualified demand from the same traffic.",
    ]}},
  { id: 'yerel-seo', type: 'text',
    tr: { h2: "Yerel SEO ile Bölgesel Görünürlük", body: [
      "Fiziksel bir konumu veya belirli bir bölgeye hizmet veren işletmeler için Google Business Profile optimizasyonu, NAP (isim-adres-telefon) tutarlılığı ve yerel içerik stratejisi, bölgesel arama sonuçlarında öne çıkmanın temelini oluşturur.",
    ]},
    en: { h2: "Regional Visibility Through Local SEO", body: [
      "For businesses with a physical location or serving a specific region, Google Business Profile optimization, NAP (name-address-phone) consistency and localized content strategy form the foundation of standing out in regional search results.",
    ]}},
  { id: 'eticaret-seo', type: 'text',
    tr: { h2: "E-Ticaret SEO'sunda Özel Yaklaşımlar", body: [
      "E-ticaret sitelerinde binlerce ürün ve kategori sayfası olabilir; bu ölçekte faceted navigation, ürün sayfası şablonları ve kategori içerik stratejisi klasik SEO'dan farklı bir yaklaşım gerektirir. Stok durumu değişen ürünlerde teknik yönlendirme kurallarının doğru kurulması, sıralamanın istikrarını korur.",
    ]},
    en: { h2: "Specialized Approaches for E-Commerce SEO", body: [
      "E-commerce sites can have thousands of product and category pages; at that scale, faceted navigation, product page templates and category content strategy require a different approach than classic SEO. Correctly configured redirect rules for out-of-stock products protect ranking stability.",
    ]}},
  { id: 'olcumleme', type: 'text',
    tr: { h2: "Ölçümleme, Raporlama ve Veri Analitiği", body: [
      "Google Analytics 4 ve Search Console verileri düzenli olarak izlenmeden, hangi çalışmanın gerçekten sonuç verdiğini bilmek mümkün değildir. Aylık raporlamada yalnızca trafik sayısını değil, hangi sayfaların hangi kelimelerle ve hangi dönüşüm oranıyla performans gösterdiğini birlikte değerlendiriyorum.",
    ]},
    en: { h2: "Measurement, Reporting and Data Analytics", body: [
      "Without regularly monitoring Google Analytics 4 and Search Console data, it's impossible to know which work is actually paying off. In monthly reporting, I look beyond raw traffic numbers to which pages perform for which keywords and at what conversion rate.",
    ]}},
  { id: 'seo-denetimi', type: 'text',
    tr: { h2: "SEO Denetimi (Audit) Süreci Nasıl İşler?", body: [
      "Her iş birliği, 100'den fazla kontrol noktasını kapsayan teknik ve içerik denetimiyle başlar: taranabilirlik, indeksleme, site hızı, içerik kalitesi ve backlink profili tek tek incelenir. Bu denetim, önceliklendirilmiş bir aksiyon planına dönüşür.",
    ]},
    en: { h2: "How the SEO Audit Process Works", body: [
      "Every engagement starts with a technical and content audit covering 100+ checkpoints: crawlability, indexing, site speed, content quality and backlink profile are examined one by one. That audit becomes a prioritized action plan.",
    ]}},
  { id: 'site-migrasyonu', type: 'text',
    tr: { h2: "Site Migrasyonu ve Teknik Geçişlerde Risk Yönetimi", body: [
      "Domain değişikliği, platform geçişi veya site yeniden tasarımı, doğru yönetilmediğinde yıllarca biriken organik otoritenin kaybolmasına yol açabilir. URL eşleştirme, 301 yönlendirme planı ve geçiş sonrası izleme, bu risklerin önüne geçmenin tek yoludur.",
    ]},
    en: { h2: "Risk Management in Site Migrations and Technical Transitions", body: [
      "A domain change, platform migration or site redesign, if mismanaged, can wipe out years of accumulated organic authority. URL mapping, a proper 301 redirect plan and post-migration monitoring are the only way to prevent that loss.",
    ]}},
  { id: 'neden-bagimsiz', type: 'cta',
    tr: { h2: "Neden Bağımsız Bir SEO Danışmanı?", body: [
      "8+ yıllık deneyimle 14 sektörde 150+ markaya danışmanlık verdim; hazırladığım her yol haritası o markaya özeldir, standart bir pakete sıkıştırılmaz. Hesabınız bir junior ekip üyesine devredilmez: sitenizi denetleyen kişi ile size her ay sonucu raporlayan kişi aynı kişidir.",
    ]},
    en: { h2: "Why Work with an Independent Consultant?", body: [
      "With 8+ years of hands-on experience across 150+ brands in 14 sectors, every roadmap I build is tailored to that specific business, not a templated package. There's no account handoff to a junior team member: the person who audits your site is the same person who reports the results to you, every month.",
    ]}},
]

export default function Page(props) {

  const router = useRouter()
  // ── Düzeltme: isEn pathname'e göre belirleniyor ──
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')

  const [aktifTab, setAktifTab] = useState('seo')
  const [domain, setDomain] = useState('')
  const [rotIdx, setRotIdx] = useState(0)
  const [fade, setFade] = useState(true)
  const [aktifSektor, setAktifSektor] = useState(null)
  const [acikFaq, setAcikFaq] = useState(null)
  const [sayacBasladi, setSayacBasladi] = useState(false)
  const sayacRef = useRef(null)

  const tabs = isEn ? HIZMET_TABS.en : HIZMET_TABS.tr
  const aktif = tabs.find(t => t.id === aktifTab) || tabs[0]
  const surec = isEn ? SUREC_ADIMLARI.en : SUREC_ADIMLARI.tr
  const sektorler = isEn ? SEKTORLER.en : SEKTORLER.tr
  const sayilar = isEn ? SAYISAL_SONUCLAR.en : SAYISAL_SONUCLAR.tr
  const faqlar = isEn ? FAQ_SORULAR.en : FAQ_SORULAR.tr

  const ROTATE_ITEMS_TR = [
    'en iyi seo danışmanı türkiye',
    'fatihemincakiroglu.com',
    'geo optimizasyonu nedir',
    'organik trafik nasıl artırılır',
    'teknik seo danışmanlığı',
  ]
  const ROTATE_ITEMS_EN = [
    'best seo consultant turkey',
    'fatihemincakiroglu.com',
    'what is geo optimization',
    'how to increase organic traffic',
    'technical seo consulting',
  ]

  useEffect(() => {
    const items = isEn ? ROTATE_ITEMS_EN : ROTATE_ITEMS_TR
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setRotIdx(i => (i + 1) % items.length)
        setFade(true)
      }, 300)
    }, 2800)
    return () => clearInterval(interval)
  }, [isEn])

  // Sayaç bölümü görünür olduğunda tetikle
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSayacBasladi(true) },
      { threshold: 0.3 }
    )
    if (sayacRef.current) observer.observe(sayacRef.current)
    return () => observer.disconnect()
  }, [])

  // Rehber bölümü: scroll ilerledikçe aktif başlığı takip eden İçindekiler
  const [aktifRehberId, setAktifRehberId] = useState(GUIDE_SECTIONS[0].id)
  const rehberRefs = useRef({})
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setAktifRehberId(entry.target.id)
        })
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    )
    Object.values(rehberRefs.current).forEach(el => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Head>
        <title>{isEn ? 'Fatih Emin Çakıroğlu | SEO & GEO Consultant' : 'SEO ve GEO Uzmanı | Fatih Emin Çakıroğlu'}</title>
        <meta name="description" content={isEn ? "8+ years growing organic traffic for 150+ businesses. SEO, GEO and digital marketing consulting to boost your visibility on Google and AI search." : "8+ yıllık deneyimle 150+ işletmenin organik trafiğini büyüttüm. SEO ve GEO danışmanlığıyla Google ve AI aramalarında görünür olun."} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en' : 'https://fatihemincakiroglu.com'} />
        {/* FAQ Schema */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqlar.map(f => ({
            "@type": "Question",
            "name": f.soru,
            "acceptedAnswer": { "@type": "Answer", "text": f.cevap }
          }))
        })}} />
      </Head>

      <div className={__si.sOD51pd}>

        {/* ── HERO ── */}
        <section className={__si.sHxIV9x}>
          <div className={__si.sGP8Nxh} style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr' }}>
            <div>
              <div className={__si.shEEplq}>
                <span className={__si.s4wi4gA}></span>
                {isEn ? 'SEO EXPERT · GEO · DIGITAL MARKETING' : 'SEO UZMANI · GEO · DİJİTAL PAZARLAMA'}
              </div>
              <h1 className={__si.s4Npbpn}>
                <span className={__si.szv76T4}>{isEn ? 'Redesign Your' : 'SEO ve GEO ile'}</span>{' '}
                <span className={__si.sTLt4N4}>{isEn ? 'Search Visibility' : 'Arama Görünürlüğünüzü'}</span>{' '}
                <span className={__si.svSk8dm}>{isEn ? 'with SEO and GEO' : 'Baştan Tasarlayın'}</span>
              </h1>
              <p className={__si.smxxzFv}>
                {isEn ? "I've grown the Google and AI search visibility of 150+ businesses. Achieving sustainable growth through data-driven SEO & GEO strategy." : '150+ işletmenin Google ve yapay zekâ aramalarındaki görünürlüğünü artırdım. Veriye dayalı SEO & GEO stratejisiyle kalıcı büyüme sağlıyorum.'}
              </p>
              {/* Girilen domain /araclar?url=... adresine taşınır ve SEO denetimi orada
                  otomatik başlar. Alan boşsa doğrudan araç sayfası açılır. */}
              <form className={__si.snx8X2F}
                onSubmit={e => {
                  e.preventDefault()
                  const d = domain.trim()
                  const yol = isEn ? '/en/tools' : '/araclar'
                  router.push(d ? `${yol}?url=${encodeURIComponent(d)}` : yol)
                }}>
                <input className={__si.sVUohFo} type="text" inputMode="url" autoCapitalize="none" spellCheck={false}
                  aria-label={isEn ? 'Your domain' : 'Alan adınız'}
                  placeholder={isEn ? 'Enter your domain...' : 'Alan adınızı girin...'} value={domain} onChange={e => setDomain(e.target.value)} />
                <button className={__si.sVyXZPN} type="submit">
                  {isEn ? 'Analyze' : 'Analiz Et'}
                </button>
              </form>
              <Link className={__si.srdd4Zd} href={isEn ? "/en/book-a-call" : "/randevu"}>
                <span className={__si.svDRyPt}>→</span>
                <div>
                  <div className={__si.s07Vcli}>{isEn ? 'Get a Free Quote' : 'Ücretsiz Teklif Al'}</div>
                  <div className={__si.sEwVXs6}>{isEn ? 'Your custom strategy within 24 hours' : '24 saat içinde özel SEO ve GEO stratejiniz'}</div>
                </div>
              </Link>
              <div className={__si.sx496xO}>
                <span className={__si.sU5khDp}></span>
                {isEn ? 'Enter your site for an instant, free SEO audit.' : 'Sitenizi girin, anında ücretsiz SEO denetimi yapalım.'}
              </div>
            </div>

            {/* Sağ - Google Mock */}
            <div style={{ position: 'relative' }}>
              {/* Gerçek sıralama rozeti: tıklayınca aşağıdaki kanıt bölümüne iner */}
              <a className={__si.shaAVjL} href="#kanit" style={{ position: 'absolute', top: '-12px' }}>
                <span className={__si.sXcc12f}>#{KANIT.sira}</span>
                <div>
                  <div className={__si.sqMNELz}>{isEn ? `“${KANIT.sorgu}” on Google` : `Google’da “${KANIT.sorgu}”`}</div>
                  <div className={__si.sEwVXs6}>{isEn ? 'Also cited in AI Overview · see proof ↓' : 'AI Bakışı’nda da kaynak · kanıtı gör ↓'}</div>
                </div>
              </a>
              <div className={__si.spDvDsr}>
                <div className={__si.sM74Lxb}>
                  <span className={__si.sBCLfet}></span>
                  <span className={__si.smGLlmZ}></span>
                  <span className={__si.sFxcfKs}></span>
                  <div className={__si.smI1fx6}>🔒 google.com/search</div>
                </div>
                <div className={__si.sEbJxu9}>
                  <div className={__si.sSQWxrm}>
                    <span className={__si.sxEQnh5} style={{ opacity: fade ? 1 : 0 }}>
                      {(isEn ? ROTATE_ITEMS_EN : ROTATE_ITEMS_TR)[rotIdx]}
                    </span>
                  </div>
                  <div className={__si.slo1cFf}>
                    {[isEn ? '+ AI Overview' : '+ AI Overview', isEn ? 'All' : 'Tümü', isEn ? 'Images' : 'Görseller', isEn ? 'News' : 'Haberler'].map((t, i) => (
                      <span className={__si.s4fYnBb} key={i} style={{ background: i === 0 ? '#e8f0fe' : 'transparent', color: i === 0 ? '#1a73e8' : '#555', fontWeight: i === 0 ? 600 : 400 }}>{t}</span>
                    ))}
                  </div>
                  <div className={__si.suiAmhG}>
                    <div className={__si.sSsQQx7}>
                      <span className={__si.sO1YVI2}>✦</span>
                      <span className={__si.sULA4ph}>AI Overview</span>
                      <span className={__si.s57FXgx}>{isEn ? 'Generating response' : 'Yanıt oluşturuluyor'}</span>
                    </div>
                    <div className={__si.sglNWpV}>
                      <div className={__si.s7116nT}>
                        {[1,2,3,4].map(i => (
                          <div className={__si.sxWJ7jc} key={i}>
                            {i === 1 ? <div><div className={__si.sxBAgio}>fatihemincakiroglu.com</div><div className={__si.s8YwmjW}></div><div className={__si.sWcG7B4}></div></div> : <><div className={__si.s6QbyO4}></div><div className={__si.s7ZNL7r}></div></>}
                          </div>
                        ))}
                      </div>
                      <div className={__si.sube1N6}>
                        <span className={__si.sjfMbkW}>✓ {isEn ? 'Verified sources' : 'Doğrulanmış kaynaklar'}</span>
                      </div>
                    </div>
                    <div className={__si.s1Olax0}>
                      <span className={__si.sCHt1cG}>AI</span>
                      <span className={__si.sqMNELz}>+312% {isEn ? 'visibility' : 'görünürlük'}</span>
                      <span className={__si.sVrSVWc}>{isEn ? 'last 90 days, GEO + AI SEO' : 'son 90 gün, GEO + AI SEO'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SAYISAL SONUÇLAR (animasyonlu counter) ── */}
        <section className={__si.scORAJS} ref={sayacRef}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sTzrK92} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {sayilar.map((s, i) => (
                <CounterCard key={i} item={s} started={sayacBasladi} isEn={isEn} />
              ))}
            </div>
          </div>
        </section>

        {/* ── GERÇEK SIRALAMA KANITI ("geo uzmanı" · Google 3. sıra + AI Bakışı) ── */}
        <SiralamaKaniti isEn={isEn} />

        {/* ── REFERANSLAR (müşteri grid) ── */}
        <section className={__si.sqi9x5V}>
          <div className={__si.sGP8Nxh} style={{ display: 'grid', gridTemplateColumns: '300px 1fr' }}>
            <div>
              <div className={__si.sX7QzrI}>
                <div className={__si.sJaxg9a}></div>
                <span className={__si.sG1Mv0F}>{isEn ? 'REFERENCES' : 'REFERANSLAR'}</span>
              </div>
              <h2 className={__si.sF8YFLW}>
                {isEn ? 'The choice of ' : 'Lider markaların '}<span className={__si.sxZGVjx}>{isEn ? 'leading brands.' : 'seçimi.'}</span>
              </h2>
              <p className={__si.sYohH0K}>
                {isEn ? 'Visibility in search and answer ecosystems through SEO, content, AI & GEO; end-to-end consulting for 150+ brands.' : 'SEO, içerik, yapay zekâ ve GEO ile arama ekosisteminde görünürlük; 150+ markaya uçtan uca danışmanlık.'}
              </p>
              <div className={__si.soIfvsc}>
                <div>
                  <div className={__si.sPdO53Q}>150+</div>
                  <div className={__si.shYFXzz}>{isEn ? 'Active brands' : 'Aktif marka'}</div>
                </div>
                <div>
                  <div className={__si.sPdO53Q}>14</div>
                  <div className={__si.shYFXzz}>{isEn ? 'Sectors' : 'Sektör'}</div>
                </div>
              </div>
            </div>
            <div className={__si.siFcRs4}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
                {MUSTERILER.map((m, i) => (
                  <div className={__si.sk9JoLf} key={i} style={{ borderRight: (i + 1) % 5 !== 0 ? '1px solid #eee' : 'none', borderBottom: i < 5 ? '1px solid #eee' : 'none' }}>{isEn ? m.en : m.tr}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── HİZMETLER ── */}
        <section className={__si.spkp5ZE}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sPAcyYI}>
              <div>
                <div className={__si.s7YgOwr}>
                  {isEn ? 'SEO IS THE MOST IMPORTANT TRAFFIC CHANNEL' : 'SEO EN ÖNEMLİ TRAFİK KANALI'}
                </div>
                <h2 className={__si.sn4SKVw}>
                  {isEn ? 'Lead Your Competition with Sustainable SEO' : 'Sürdürülebilir SEO ile Rekabetinizde Lider Olun'}
                </h2>
                <p className={__si.sxTvWN9}>
                  {isEn ? 'We accelerate your brand\'s digital growth with a holistic approach combining technical SEO, content strategy and AI optimization.' : 'Teknik SEO, içerik stratejisi ve AI optimizasyonunu birleştiren bütünsel yaklaşımımızla markanızın dijital büyümesini hızlandırıyoruz.'}
                </p>
              </div>
              <Link className={__si.sM7pr9l} href={isEn ? '/en/contact' : '/iletisim'}>
                {isEn ? 'Request SEO Analysis' : 'Siteniz için SEO Analizi Talep Et'}
              </Link>
            </div>
            <div className={__si.s9IB3qD}>
              {tabs.map(t => (
                <button className={__si.sgPpqTx} key={t.id} onClick={() => setAktifTab(t.id)} style={{ borderRadius: '10px', border: aktifTab === t.id ? '2px solid var(--orange)' : '2px solid #eee', color: aktifTab === t.id ? 'var(--orange)' : '#555', fontWeight: aktifTab === t.id ? 700 : 500 }}>
                  <span className={__si.sfaToIf}>{t.ikon}</span> {t.label}
                </button>
              ))}
            </div>
            <div className={__si.sedqUEj} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <h3 className={__si.sWIlGln}>{aktif.label}</h3>
                <p className={__si.sUwm7v0}>{aktif.aciklama}</p>
                <Link className={__si.sVIvUbe} href={aktif.link}>
                  {aktif.linkLabel}
                </Link>
              </div>
              <div className={__si.s0hVf2b}>
                <div className={__si.sibpD7l}>
                  <span className={__si.sI2ZCZO}>{isEn ? 'REAL CLIENT DATA' : 'GERÇEK MÜŞTERİ VERİSİ'}</span>
                </div>
                <div className={__si.s1dx6vm}>{isEn ? '6-Month SEO Transformation' : '6 Aylık SEO Dönüşümü'}</div>
                <div className={__si.sxZxCSk} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                  <div className={__si.sD6sKXs}>
                    <div className={__si.s7PNNRK}>▸ {isEn ? 'BEFORE' : 'ÖNCESİ'}</div>
                    <div className={__si.s9Vgoos}>{aktif.grafik.oncesi.aylik}</div>
                    <div className={__si.sEwKoyu}>{isEn ? 'monthly sessions' : 'aylık oturum'}</div>
                  </div>
                  <div className={__si.sZRRxoU}>
                    <div className={__si.sh9qrwf}>▸ {isEn ? 'AFTER' : 'SONRASI'}</div>
                    <div className={__si.s9Vgoos}>{aktif.grafik.sonrasi.aylik}</div>
                    <div className={__si.sEwKoyu}>{isEn ? 'monthly sessions' : 'aylık oturum'}</div>
                  </div>
                </div>
                <div className={__si.sZV2aI6}>
                  {['Oct','Nov','Dec','Jul','Aug','Sep'].map((ay, i) => (
                    <div className={__si.scXKuhx} key={i}>
                      <div className={__si.sqLxrUt} style={{ background: i < 3 ? '#fca5a5' : '#86efac', height: `${i < 3 ? 20 + i * 8 : 35 + (i-3) * 10}px` }}></div>
                      <span className={__si.sxfTxLr}>{ay}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SEO, GEO ve AI GÖRÜNÜRLÜĞÜ REHBERİ ── */}
        <section className={`seo-guide-section ${__si.svIVjxA}`}>
          <div className={__si.swj1Pn6}>

            {/* Üst kart: badge, başlık, alt başlık, etiketler, CTA */}
            <div className={`seo-guide-card ${__si.sbaufFO}`}>
              <span className={__si.svgzJ1x}>
                {isEn ? 'GUIDE' : 'REHBER'}
              </span>
              <h2 className={__si.sbmigEj}>
                {isEn ? 'Sustainable Growth with SEO, GEO and AI Visibility' : 'SEO, GEO ve AI Görünürlüğü ile Sürdürülebilir Büyüme'}
              </h2>
              <p className={__si.sxJCjz0}>
                {isEn ? "Organic rankings, AI answer engines and LLM citation. Strategy, technical execution and measurement, managed under one roof by a single dedicated consultant." : 'Organik sıralamalar, yapay zekâ yanıt motorları ve LLM kaynaklığı. Strateji, teknik uygulama ve ölçümleme, tek bir uzman danışman çatısı altında yönetilir.'}
              </p>
              <div className={__si.sXIAL7I}>
                {['SEO', 'GEO', 'AI SEO'].map(tag => (
                  <span className={__si.sFvGg4O} key={tag}>{tag}</span>
                ))}
              </div>
              <Link className={__si.skJSJ0T} href={isEn ? '/en/book-a-call' : '/randevu'}>
                {isEn ? 'Get a Free Consultation →' : 'Ücretsiz Görüşme Al →'}
              </Link>
            </div>

            {/* İçerik: sol TOC (scroll ile hareket eden + aktif başlığı takip eden) + sağ içerik */}
            <div className={`seo-guide-grid ${__si.sCEmEns}`} style={{ display: 'grid', gridTemplateColumns: '260px 1fr' }}>

              {/* Sol TOC - dış hücre grid tarafından tam yüksekliğe stretch edilir, sticky iç div'de */}
              <div className="seo-guide-toc">
                <div className={`sticky-sidebar ${__si.sSKZkNO}`} style={{ position: 'sticky', top: 'calc(var(--nav-h) + 24px)' }}>
                  <div className={__si.scqmVeL}>
                    {isEn ? 'CONTENTS' : 'İÇİNDEKİLER'}
                  </div>
                  <div className={__si.sqYHLfg}>
                    {GUIDE_SECTIONS.map(sec => {
                      const active = aktifRehberId === sec.id
                      return (
                        <a className={__si.sF2FjDZ} key={sec.id} href={`#${sec.id}`}
                          style={{ color: active ? '#fff' : '#999', background: active ? 'rgba(232,86,10,0.18)' : 'transparent', borderLeft: active ? '2px solid var(--orange)' : '2px solid transparent', fontWeight: active ? 700 : 400 }}>
                          {isEn ? sec.en.h2 : sec.tr.h2}
                        </a>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Sağ içerik */}
              <div className={`seo-guide-content ${__si.sloEpTy}`}>

                {GUIDE_SECTIONS.map(sec => {
                  const t = isEn ? sec.en : sec.tr
                  const isCta = sec.type === 'cta'
                  return (
                    <div className={__si.sJPFR7m} key={sec.id} id={sec.id}
                      ref={el => { if (el) rehberRefs.current[sec.id] = el }}
                      style={{ marginBottom: isCta ? '0' : '36px' }}>
                      <h2 className={__si.soEx4e7}>
                        {t.h2}
                      </h2>
                      {t.body.map((p, i) => (
                        <p className={__si.sXU8kxK} key={i} style={{ marginBottom: i === t.body.length - 1 && sec.type === 'text' ? '0' : '12px' }}>{p}</p>
                      ))}

                      {/* SEO tablosu */}
                      {sec.type === 'table' && (
                        <div className={__si.sMweqp4}>
                          <div className={__si.smH6yp4}>
                            <table className={__si.s5OWvRU}>
                              <thead>
                                <tr className={__si.sdwxShD}>
                                  {(isEn ? ['Focus Area', 'What I Do', 'Impact for Your Brand'] : ['Uygulama Alanı', 'Yapılan Çalışma', 'Markaya Katkısı']).map((s, i) => (
                                    <th className={__si.sSyI2Pd} key={i} style={{ color: i === 0 ? '#aaa' : 'var(--orange-acik)' }}>{s}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {(isEn ? [
                                  ['Technical Foundation', 'Site speed audit, crawlability fixes and Core Web Vitals optimization.', 'A faster site that search bots can crawl and index without friction.'],
                                  ['Content Architecture', 'Content planning built on search intent and topical authority.', 'Content that matches what users are actually looking for.'],
                                  ['Competitor & Market Analysis', 'Mapping gaps and opportunities specific to your sector.', 'Keywords with a faster, more realistic path to page one.'],
                                  ['User Experience', 'Mobile responsiveness, page speed and simplified conversion flow.', 'Lower bounce rate and more qualified leads from the same traffic.'],
                                  ['Measurement & Reporting', 'Monthly performance tracking and strategy adjustments.', 'A transparent process where you can see the return on your investment.'],
                                ] : [
                                  ['Teknik Altyapı', 'Site hızı denetimi, tarama hatalarının giderilmesi ve Core Web Vitals optimizasyonu.', 'Botların sorunsuz tarayıp indeksleyebildiği, hızlı bir site.'],
                                  ['İçerik Mimarisi', "Arama niyetine ve topical authority'ye dayalı içerik planlaması.", 'Kullanıcının gerçekte aradığıyla örtüşen içerik.'],
                                  ['Rakip & Pazar Analizi', 'Sektörünüze özgü boşlukların ve fırsatların haritalanması.', 'İlk sayfaya daha hızlı ve gerçekçi bir yol kat eden anahtar kelimeler.'],
                                  ['Kullanıcı Deneyimi', 'Mobil uyumluluk, sayfa hızı ve sadeleştirilmiş dönüşüm akışı.', 'Daha düşük hemen çıkma oranı, aynı trafikten daha fazla nitelikli talep.'],
                                  ['Ölçümleme & Raporlama', 'Aylık performans takibi ve strateji güncellemeleri.', 'Yatırımınızın karşılığını şeffaf biçimde gördüğünüz bir süreç.'],
                                ]).map((row, i) => (
                                  <tr className={__si.saOtRYi} key={i} style={{ background: i % 2 === 0 ? '#fff' : '#faf9f7' }}>
                                    {row.map((cell, j) => (
                                      <td className={__si.sOTSBsy} key={j} style={{ color: j === 0 ? '#111' : '#555', fontWeight: j === 0 ? 700 : 400 }}>{cell}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* GEO kazanım listesi */}
                      {sec.type === 'list' && (
                        <div className={__si.sJMuOhZ}>
                          {(isEn ? [
                            'Being cited as a trusted source inside AI Overview, ChatGPT or Perplexity answers builds authority that clicks alone cannot buy.',
                            "Classic ranking factors lean on link authority; GEO leans on semantic depth, citability and how directly your content answers a question.",
                            'A page that ranks lower in classic search can still be the first source an AI system cites, if its answer is the clearest one available.',
                            'Brands that establish themselves early in AI-driven discovery gain a durable edge as algorithms keep evolving.',
                          ] : [
                            'AI Overview, ChatGPT veya Perplexity yanıtlarında güvenilir bir kaynak olarak gösterilmek, tek başına tıklamayla satın alınamayacak bir otorite kazandırır.',
                            'Klasik sıralama faktörleri link otoritesine yaslanırken; GEO, anlamsal derinliğe, alıntılanabilirliğe ve içeriğin soruyu ne kadar doğrudan yanıtladığına yaslanır.',
                            'Klasik aramada gerilerde olan bir sayfa, en açık yanıtı verdiği için yapay zekâ tarafından ilk sırada kaynak gösterilebilir.',
                            'Yapay zekâ destekli keşif sürecinde erken konumlanan markalar, algoritmalar geliştikçe kalıcı bir avantaj elde eder.',
                          ]).map((txt, i) => (
                            <div className={__si.s2ZcexA} key={i}>
                              <span className={__si.sP80VDD}>→</span>
                              <span>{txt}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Kapanış CTA */}
                      {isCta && (
                        <div className={__si.s5BvKUs}>
                          <div>
                            <div className={__si.spQf5SU}>
                              {isEn ? 'Want a roadmap tailored to your brand?' : 'Markanıza özel bir yol haritası ister misiniz?'}
                            </div>
                            <div className={__si.s5vApSV}>
                              {isEn ? 'Book a free discovery call, no obligation.' : 'Ücretsiz keşif görüşmesi için hemen randevu alın.'}
                            </div>
                          </div>
                          <Link className={__si.s7PDcSx} href={isEn ? '/en/book-a-call' : '/randevu'}>
                            {isEn ? 'Book a Free Call →' : 'Ücretsiz Görüşme →'}
                          </Link>
                        </div>
                      )}
                    </div>
                  )
                })}

              </div>
            </div>
          </div>
          <style jsx>{`
            @media (max-width: 860px) {
              .seo-guide-section { padding: 40px 16px !important; }
              .seo-guide-card { padding: 32px 22px !important; }
              .seo-guide-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 20px !important; }
              .seo-guide-toc { display: none !important; }
              .seo-guide-content { padding: 26px 20px !important; }
            }
          `}</style>
        </section>

        {/* ── NEDEN BEN? (Kişisel marka) ── */}
        <section className={__si.swAslis}>
          <div className={__si.sGP8Nxh} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            <div>
              <div className={__si.sAQwVT9}>
                ✦ {isEn ? 'WHY ME?' : 'NEDEN BEN?'}
              </div>
              <h2 className={__si.sx3gzkt}>
                {isEn ? <>5 years teacher,<br /><span className={__si.s4TW1EX}>5 years SEO expert.</span></> : <>5 yıl öğretmen,<br /><span className={__si.s4TW1EX}>5 yıl SEO uzmanı.</span></>}
              </h2>
              <p className={__si.sBzE6Vb}>
                {isEn
                  ? "I taught IB curriculum for 5 years. Teaching isn't about transferring knowledge; it's about making someone understand. That perspective shapes everything I do in SEO: clear strategies, explainable results, no jargon."
                  : '5 yıl IB müfredatıyla öğretmenlik yaptım. Öğretmek, bilgiyi aktarmak değil, karşındakinin anlamasını sağlamaktır. Bu bakış açısı SEO\'daki her şeyimi şekillendiriyor: net stratejiler, açıklanabilir sonuçlar, jargon yok.'}
              </p>
              <p className={__si.svz39OZ}>
                {isEn
                  ? '2018\'den beri 150+ markayla, 14 farklı sektörde büyüme hikâyeleri yazdım. Bağımsız danışman olarak doğrudan sizinle çalışıyorum.'
                  : '2018\'den beri 150+ markayla, 14 farklı sektörde büyüme hikâyeleri yazdım. Bağımsız danışman olarak doğrudan sizinle çalışıyorum; ara katmanlar yok.'}
              </p>
              <Link className={__si.sVIvUbe} href={isEn ? '/en/about' : '/hakkimda'}>
                {isEn ? 'Full Story →' : 'Hikâyemi Oku →'}
              </Link>
            </div>
            {/* Zaman çizelgesi */}
            <div className={__si.sxBpEM7}>
              {[
                { yil: '2013-2018', baslik: isEn ? 'IB Teacher' : 'IB Öğretmeni', aciklama: isEn ? 'Marmara University Computer Education graduate. 5 years teaching critical thinking and structured problem-solving.' : 'Marmara Üniversitesi Bilgisayar Eğitimi mezunu. 5 yıl eleştirel düşünme ve yapılandırılmış problem çözme öğrettim.', ikon: '🎓', renk: '#a78bfa' },
                { yil: '2018-2022', baslik: isEn ? 'SEO Specialist' : 'SEO Uzmanı', aciklama: isEn ? 'Entered the digital world. Worked with agencies and in-house teams, grew across 14 sectors.' : 'Dijital dünyaya girdim. Ajans ve in-house ekiplerde çalışarak 14 sektörde büyüdüm.', ikon: '🔍', renk: '#22d3ee' },
                { yil: '2022-', baslik: isEn ? 'Independent Consultant' : 'Bağımsız Danışman', aciklama: isEn ? '150+ brands, direct collaboration, sustainable growth. Both SEO and GEO.' : '150+ marka, doğrudan iş birliği, sürdürülebilir büyüme. Hem SEO hem GEO.', ikon: '🚀', renk: '#f0661a' },
              ].map((item, i, arr) => (
                <div className={__si.sdUkCaI} key={i} style={{ position: 'relative' }}>
                  <div className={__si.smGTVfL}>
                    <div className={__si.slxMlk2} style={{ background: item.renk }}>{item.ikon}</div>
                    {i < arr.length - 1 && <div className={__si.sqcOrNu}></div>}
                  </div>
                  <div className={__si.svTYiMp} style={{ paddingBottom: i < arr.length - 1 ? '28px' : '0' }}>
                    <div className={__si.sgAUFXV} style={{ color: item.renk }}>{item.yil}</div>
                    <div className={__si.sRRIVo5}>{item.baslik}</div>
                    <div className={__si.sxWfoZ8}>{item.aciklama}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MEDYADA & ARAÇLAR ──
             Eskiden hepsi tek sırada, aynı görünen renkli metin etiketleriydi;
             hangisinin yayın hangisinin araç olduğu ayırt edilemiyordu.
             Artık iki ayrı gruba bölünmüş, simgeli ve okunabilir bir şerit. */}
        <section className={__si.sunaSvj}>
          <div className={__si.swj1Pn6}>

            {[
              {
                etiket: isEn ? 'FEATURED IN' : 'MEDYADA & YAYINLAR',
                marka: ['sel', 'ahrefsBlog', 'semrushAcademy'],
                vurgu: '#0891b2',
              },
              {
                etiket: isEn ? 'TOOLS & PLATFORMS' : 'KULLANILAN ARAÇLAR',
                marka: ['googlePartner', 'gsc', 'semrush', 'ahrefs', 'seomonitor', 'screamingfrog', 'chatgpt', 'perplexity', 'claude'],
                vurgu: 'var(--orange)',
              },
            ].map((grup, gi) => (
              <div key={gi} style={{ marginTop: gi ? '36px' : 0 }}>

                {/* Başlık + ince çizgi */}
                <div className={__si.sxoD2Pc}>
                  <span className={__si.siXKJXx} style={{ background: grup.vurgu }} />
                  <span className={__si.sNfxEHm}>
                    {grup.etiket}
                  </span>
                  <span className={__si.s5nQBB0} />
                </div>

                <div className="marka-serit">
                  {grup.marka.map(id => (
                    <div key={id} className="marka-kutu">
                      <BrandMark id={id} boyut={26} />
                      <span className="marka-ad">{BRANDS[id].isim}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* ── VAKA ÇALIŞMALARI ÖNİZLEME ── */}
        <section className={__si.sqi9x5V}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sNHB1ri}>
              <div>
                <div className={__si.srbNgYZ}>
                  {isEn ? 'CASE STUDIES' : 'VAKA ÇALIŞMALARI'}
                </div>
                <h2 className={__si.sAVU2au}>
                  {isEn ? 'Real results,' : 'Gerçek sonuçlar,'}{' '}
                  <span className={__si.sxZGVjx}>{isEn ? 'real brands.' : 'gerçek markalar.'}</span>
                </h2>
              </div>
              <Link className={__si.sMSpwwx} href={isEn ? '/en/case-studies' : '/vakalar'}>
                {isEn ? 'All case studies →' : 'Tüm vakalar →'}
              </Link>
            </div>
            <div className={__si.sZAcFvi} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {VAKALAR.map((v, i) => (
                <Link className={__si.sNpVZo9} key={i} href={isEn ? '/en/case-studies' : '/vakalar'}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.1)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                  {/* Görsel üst bant */}
                  <div className={__si.sXPSNEr} style={{ background: v.bg, borderBottom: `2px solid ${v.renk}` }}>
                    <div>
                      <div className={__si.sZxQ7bq} style={{ color: v.renk }}>{v.metrik}</div>
                      <div className={__si.s77vieo}>{isEn ? v.metrik_label_en : v.metrik_label_tr}</div>
                    </div>
                    <div className={__si.sCNxe4L}>{v.ikon}</div>
                  </div>
                  <div className={__si.sAk2H0f}>
                    <div className={__si.sTbsIwj}>
                      {isEn ? v.sektor_en : v.sektor_tr}
                    </div>
                    <h3 className={__si.shxW7Ka}>{isEn ? v.baslik_en : v.baslik_tr}</h3>
                    <p className={__si.sQ1Tl4L}>{isEn ? v.aciklama_en : v.aciklama_tr}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── MÜŞTERİ YORUMLARI ── */}
        <section className={__si.spkp5ZE}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sUrH6fs}>
              <div className={__si.s7YgOwr}>
                {isEn ? 'CLIENT TESTIMONIALS' : 'MÜŞTERİ YORUMLARI'}
              </div>
              <h2 className={__si.swRZhwM}>
                {isEn ? 'Client Experiences' : 'Müşterilerin Deneyimleri'}
              </h2>
              <p className={__si.sU08ERr}>
                {isEn ? 'Hear directly from teams about the impact we achieved together across many different industries.' : 'Çok farklı sektörlerde, birlikte yürüttüğümüz projelerde elde ettiğimiz etkileri doğrudan ekiplerden dinleyin.'}
              </p>
            </div>
            <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr' }}>
              <div className={__si.s1INtGa}>
                <div>
                  <div className={__si.srzky8g}>❝</div>
                  <p className={__si.sps212B}>{isEn ? REFERANSLAR[0].yorum_en : REFERANSLAR[0].yorum_tr}</p>
                </div>
                <div className={__si.sie0mo5}>
                  <div className={__si.sZdl1z9}>M</div>
                  <div>
                    <div className={__si.sG9bqgr}>{REFERANSLAR[0].isim}</div>
                    {/* Düzeltme: sirket artık var */}
                    <div className={__si.svMI5sx}>{REFERANSLAR[0].unvan} · {REFERANSLAR[0].sirket}</div>
                  </div>
                  <span className={__si.sNDtFRN}>{isEn ? REFERANSLAR[0].sektor_en : REFERANSLAR[0].sektor_tr}</span>
                </div>
              </div>
              <div className={__si.sidu2wp}>
                {[REFERANSLAR[1], REFERANSLAR[3]].map((r, i) => (
                  <div className={__si.sOi1sOp} key={i}>
                    <p className={__si.sSOmm8B}>{isEn ? r.yorum_en : r.yorum_tr}</p>
                    <div className={__si.sf0C79q}>
                      <div className={__si.sRpXwxg}>{r.isim[0]}</div>
                      <div>
                        <div className={__si.sqMNELz}>{r.isim}</div>
                        <div className={__si.sVrSVWc}>{r.unvan}</div>
                      </div>
                      <span className={__si.sVGJL7R}>{isEn ? r.sektor_en : r.sektor_tr}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className={__si.sidu2wp}>
                {[REFERANSLAR[2], REFERANSLAR[4]].map((r, i) => (
                  <div className={__si.sOi1sOp} key={i}>
                    <p className={__si.sSOmm8B}>{isEn ? r.yorum_en : r.yorum_tr}</p>
                    <div className={__si.sf0C79q}>
                      <div className={__si.sRpXwxg}>{r.isim[0]}</div>
                      <div>
                        <div className={__si.sqMNELz}>{r.isim}</div>
                        <div className={__si.sVrSVWc}>{r.unvan}</div>
                      </div>
                      <span className={__si.sVGJL7R}>{isEn ? r.sektor_en : r.sektor_tr}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SÜREÇ ADIMLARI ── */}
        <section className={__si.sqi9x5V}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sPRJihL}>
              <div className={__si.srbNgYZ}>
                {isEn ? 'HOW I WORK' : 'NASIL ÇALIŞIYORUM?'}
              </div>
              <h2 className={__si.sAVU2au}>
                {isEn ? <>From discovery to<br /><span className={__si.sxZGVjx}>measurable results</span></> : <>Keşiften<br /><span className={__si.sxZGVjx}>ölçülebilir sonuçlara</span></>}
              </h2>
            </div>
            <div className={__si.sABL2xK} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', position: 'relative' }}>
              {/* bağlantı çizgisi */}
              <div className={__si.sxwMC1r} style={{ position: 'absolute', top: '44px' }}></div>
              {surec.map((adim, i) => (
                <div className={__si.sIfI1Ku} key={i} style={{ position: 'relative' }}>
                  <div className={__si.sihXzjD}>
                    {adim.ikon}
                  </div>
                  <div className={__si.slF0IXM}>{adim.no}</div>
                  <div className={__si.sG5c0c4}>{adim.baslik}</div>
                  <div className={__si.sjTKrKs}>{adim.aciklama}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SEKTÖR SEÇİCİ ── */}
        <section className={__si.spkp5ZE}>
          <div className={__si.swj1Pn6}>
            <div className={__si.seOZhbr} style={{ display: 'grid', gridTemplateColumns: '340px 1fr' }}>
              <div>
                <div className={__si.s7YgOwr}>
                  {isEn ? 'YOUR SECTOR' : 'SEKTÖRÜNÜZ'}
                </div>
                <h2 className={__si.sg9gWBx}>
                  {isEn ? 'Which sector are you in?' : 'Hangi sektördesiniz?'}
                </h2>
                <p className={__si.sYohH0K}>
                  {isEn ? 'Select your sector to see the most relevant case study and strategy for you.' : 'Sektörünüzü seçerek size en uygun vaka çalışmasını ve stratejiyi görün.'}
                </p>
                {aktifSektor && (
                  <div className={__si.sxDRFlY}>
                    <div className={__si.s2Fdj67}>
                      {sektorler.find(s => s.id === aktifSektor)?.ipucu}
                    </div>
                    <Link className={__si.sQGRaI8} href={sektorler.find(s => s.id === aktifSektor)?.link || '#'}>
                      {isEn ? 'View case study →' : 'Vakayı gör →'}
                    </Link>
                  </div>
                )}
              </div>
              <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {sektorler.map(s => (
                  <button className={__si.szxnmRb} key={s.id} onClick={() => setAktifSektor(aktifSektor === s.id ? null : s.id)} style={{ borderRadius: '12px', border: aktifSektor === s.id ? '2px solid var(--orange)' : '1px solid #eee', background: aktifSektor === s.id ? '#fff7ed' : '#fff' }}>
                    <div className={__si.s6oU8vY}>{s.ikon}</div>
                    <div className={__si.s07Vcli} style={{ color: aktifSektor === s.id ? 'var(--orange)' : '#333' }}>{s.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── BLOG ── */}
        <section className={__si.sqi9x5V}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sfl0SUi} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <div className={__si.sZtuPE5}>
                  <div className={__si.sJaxg9a}></div>
                  <span className={__si.sG1Mv0F}>BLOG</span>
                </div>
                <h2 className={__si.s6HIkAr}>
                  {isEn ? <>The new <span className={__si.sxZGVjx}>art of SEO,</span><br />weekly notes.</> : <>SEO&apos;nun yeni <span className={__si.sxZGVjx}>sanatı,</span><br />haftalık notlar.</>}
                </h2>
                <p className={__si.sYohH0K}>
                  {isEn ? 'Visibility in SEO, GEO and AI search: current insights and actionable frameworks from source articles.' : 'SEO, GEO ve yapay zekâ aramalarında görünürlük: kaynak makalelerden derlenen güncel içgörüler ve uygulanabilir çerçeveler.'}
                </p>
                <Link className={__si.stw8665} href={isEn ? '/en/blog' : '/blog'}>
                  {isEn ? 'All articles →' : 'Tüm yazılar →'}
                </Link>
              </div>
              <div className={__si.sQ0Eru9}>
                <div className={__si.sgRQ1FJ}>
                  <span className={__si.sTml0s6}>№ 01</span>
                  <span className={__si.sS7ztBx}>{isEn ? 'CONTENT' : 'İÇERİK'}</span>
                </div>
                <h3 className={__si.sZYTZxz}>
                  {isEn ? '2026 Technical SEO Priorities: Core Web Vitals and Crawl Optimization' : 'Teknik SEO\'da 2026 Öncelikleri: Core Web Vitals ve Crawl Optimizasyonu'}
                </h3>
                <div className={__si.sSXExxk}>Fatih Emin Çakıroğlu · ~8 {isEn ? 'min' : 'dk'}</div>
              </div>
            </div>
            <div className={__si.sxxNVuY}>
              <div className={__si.svnDxhh}>
                <span className={__si.sky7iog}>{isEn ? 'RECENTLY ADDED' : 'SON EKLENENLER'}</span>
              </div>
              <div className={__si.sFX0Mze} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 200px 80px' }}>
                {['', isEn ? 'CONTENT' : 'İÇİNDEKİLER', isEn ? 'AUTHOR' : 'YAZAR', isEn ? 'TIME' : 'SÜRE'].map((h, i) => (
                  <div className={__si.seDpAKP} key={i}>{h}</div>
                ))}
              </div>
              {BLOG_YAZILARI.map((y, i) => (
                <Link className={__si.sQTomRJ} key={i} href={isEn ? enYol(y.slug) : `/${y.slug}`} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 200px 80px', borderBottom: i < BLOG_YAZILARI.length - 1 ? '1px solid #f5f5f5' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#faf9f7'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <span className={__si.sKVzPmf}>{y.no}</span>
                  <span className={__si.sNqRtIn}>{isEn ? y.baslik_en : y.baslik_tr}</span>
                  <span className={__si.sh8UpUF}>{y.yazar}</span>
                  <span className={__si.sOTAvm5}>{isEn ? (y.sure_en || y.sure) : y.sure}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className={__si.spkp5ZE}>
          <div className={__si.she2QvH} style={{ display: 'grid', gridTemplateColumns: '340px 1fr' }}>
            <div>
              <div className={__si.s7YgOwr}>
                FAQ
              </div>
              <h2 className={__si.sg9gWBx}>
                {isEn ? 'Frequently asked questions' : 'Sık sorulan sorular'}
              </h2>
              <p className={__si.sYohH0K}>
                {isEn ? 'Can\'t find what you\'re looking for? Reach out directly.' : 'Aradığınızı bulamadınız mı? Doğrudan iletişime geçin.'}
              </p>
              <Link className={__si.sUCcpSv} href={isEn ? '/en/contact' : '/sss'}>
                {isEn ? 'All FAQs →' : 'Tüm SSS →'}
              </Link>
            </div>
            <div className={__si.sxBpEM7}>
              {faqlar.map((f, i) => (
                <div key={i} style={{ borderBottom: i < faqlar.length - 1 ? '1px solid #eee' : 'none' }}>
                  <button className={__si.sPx8Rc3} onClick={() => setAcikFaq(acikFaq === i ? null : i)}>
                    <span className={__si.sLNUhJX}>{f.soru}</span>
                    <span className={__si.sUfN9Ni} style={{ color: acikFaq === i ? 'var(--orange)' : '#aaa', transform: acikFaq === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
                  </button>
                  {acikFaq === i && (
                    <div className={__si.syhH5NH}>
                      {f.cevap}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ÇALIŞMA ORTAMI ──
             Eskiden tek tip gri etiket yığınıydı; hangi aracın ne işe
             yaradığı belli değildi. Artık kategoriye ayrılmış, her aracın
             ne için kullanıldığını yazan kart ızgarası. */}
        <section className={__si.sNpZTmS}>
          <div className={__si.swj1Pn6}>

            <div className={__si.sVzEfv2}>
              <div className={__si.sj4PQw5}>
                {isEn ? 'WORK ENVIRONMENT' : 'ÇALIŞMA ORTAMI'}
              </div>
              <h2 className={__si.sdtc2PN}>
                {isEn ? 'Every project runs on ' : 'Her proje '}
                <span className={__si.sxZGVjx}>{isEn ? 'these tools' : 'bu araçlarla'}</span>
                {isEn ? '' : ' yürüyor'}
              </h2>
            </div>

            {[
              {
                baslik: isEn ? 'Data & Analysis' : 'Veri & Analiz',
                marka: ['semrush', 'ahrefs', 'seomonitor', 'gsc'],
              },
              {
                baslik: isEn ? 'AI Search' : 'AI Arama',
                marka: ['chatgpt', 'perplexity', 'claude', 'gemini'],
              },
              {
                baslik: isEn ? 'Technical & Ads' : 'Teknik & Reklam',
                marka: ['screamingfrog', 'googlePartner', 'metaBusiness', 'bing'],
              },
            ].map((grup, gi) => (
              <div className={__si.syhSrcc} key={gi}>
                <div className={__si.s2NVMxu}>
                  {grup.baslik}
                </div>
                <div className="arac-grid">
                  {grup.marka.map(id => (
                    <div key={id} className="arac-kart">
                      <BrandMark id={id} boyut={34} />
                      <div className={__si.sMxKmbZ}>
                        <div className={__si.snl4pQy}>{BRANDS[id].isim}</div>
                        <div className={__si.sxWqprS}>{BRANDS[id].not}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* ── CTA ── */}
        <section className={__si.sqWS6cQ}>
          <div className={__si.sxxGtMd}>
            <h2 className={__si.sNQ6UF1}>
              {isEn ? <>Free discovery call<br /><span className={__si.sxZGVjx}>for your site</span></> : <>Siteniz için ücretsiz<br /><span className={__si.sxZGVjx}>keşif görüşmesi</span></>}
            </h2>
            <p className={__si.sx90Rek}>
              {isEn ? 'I evaluate your goals and create a custom SEO & GEO roadmap. Completely free.' : 'Hedeflerinizi değerlendirip size özel SEO ve GEO yol haritası oluşturuyorum. Tamamen ücretsiz.'}
            </p>
            <div className={__si.svlngFU}>
              <Link className={__si.syhaV75} href={isEn ? '/en/contact' : '/iletisim'}>
                {isEn ? 'Get in Touch →' : 'İletişime Geç →'}
              </Link>
              <Link className={__si.sqOREvV} href={isEn ? "/en/book-a-call" : "/randevu"}>
                {isEn ? 'Book a Call' : 'Randevu Al'}
              </Link>
            </div>
          </div>
        </section>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        /* ── Marka şeridi (Medyada & Araçlar) ── */
        .marka-serit {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .marka-kutu {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 16px 9px 10px;
          border-radius: 10px;
          background: #131313;
          border: 1px solid #202020;
          position: relative;
          transition: transform 0.2s;
        }
        /* Hover vurgusu ayrı katmanda: yalnızca opacity ve transform canlandırılır
           (GPU'da birleştirilir, sayfa yeniden çizilmez). */
        .marka-kutu::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          border: 1px solid #2e2e2e;
          background: rgba(255, 255, 255, 0.016);
          opacity: 0;
          transition: opacity 0.2s;
          pointer-events: none;
        }
        .marka-kutu:hover { transform: translateY(-1px); }
        .marka-kutu:hover::after { opacity: 1; }
        .marka-ad {
          font-size: 13px;
          font-weight: 600;
          color: #b4b4b4;
          white-space: nowrap;
        }

        /* ── Araç kartları (Çalışma Ortamı) ── */
        .arac-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        .arac-kart {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          border-radius: 12px;
          background: #171717;
          border: 1px solid #232323;
          transition: border-color 0.2s, background 0.2s;
        }
        .arac-kart:hover {
          background: #1c1c1c;
          border-color: #333;
        }

        @media (max-width: 900px) {
          .arac-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 520px) {
          .arac-grid { grid-template-columns: 1fr; }
          .marka-kutu { padding: 8px 12px 8px 8px; }
          .marka-ad { font-size: 12px; }
        }

        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 768px) {
          section { padding-left: 20px !important; padding-right: 20px !important; }

          /* Hero */
          section:first-of-type > div { grid-template-columns: minmax(0, 1fr) !important; }
          section:first-of-type > div > div:last-child { display: none; }

          /* Sayaç */
          .sayac-grid { grid-template-columns: repeat(2, 1fr) !important; }

          /* Genel grid'ler 1 kolona */
          section > div > div[style*="grid-template-columns: 1fr 1fr"],
          section > div > div[style*="grid-template-columns: 1.2fr"],
          section > div > div[style*="grid-template-columns: 300px"],
          section > div > div[style*="grid-template-columns: 340px"],
          section > div > div[style*="grid-template-columns: repeat(3"],
          section > div > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 24px !important;
          }

          /* Müşteri grid 2 kolon */
          section > div > div[style*="gridTemplateColumns: repeat(5"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }

          /* Süreç adımları */
          section > div > div[style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
          section > div > div[style*="repeat(4, 1fr)"] > div:nth-child(odd)::after { display: none; }

          /* Blog tablo */
          a[style*="gridTemplateColumns: 60px 1fr 200px 80px"] {
            grid-template-columns: 40px 1fr !important;
          }
          a[style*="gridTemplateColumns: 60px 1fr 200px 80px"] > span:nth-child(3),
          a[style*="gridTemplateColumns: 60px 1fr 200px 80px"] > span:nth-child(4) { display: none; }

          /* Vaka çalışmaları bağlantı çizgisi */
          div[style*="position: absolute; top: 44px"] { display: none; }
        }
      ` }} />
    </>
  )
}

// ── Sayaç kartı bileşeni ──
function CounterCard({ item, started, isEn }) {
  const count = useCounter(item.sayi, 1800, started)
  return (
    <div className={__si.sanoTKx}>
      <div className={__si.sIwLzCu}>{item.ikon}</div>
      <div className={__si.sX62h8e}>
        <span style={{ color: item.renk }}>{count}</span>{item.suffix}
      </div>
      <div className={__si.shHO4Tz}>{item.label}</div>
      <div className={__si.sTml0s6}>{item.alt}</div>
    </div>
  )
}

