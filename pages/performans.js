import __si from '../styles/si/pages/performans.module.css'
import Link from 'next/link';
import IlgiliRehberler from '../components/IlgiliRehberler';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';

const ISTATISTIKLER = [
  { rakam: '4.2x', tr: 'Ortalama ROAS (e-ticaret kampanyaları)', en: 'Average ROAS (e-commerce campaigns)' },
  { rakam: '%38', tr: 'Ortalama CAC düşüşü (ilk 90 günde)', en: 'Average CAC reduction (first 90 days)' },
  { rakam: '2.8x', tr: 'Dönüşüm oranı artışı (CRO çalışmaları)', en: 'Conversion rate lift (CRO work)' },
  { rakam: '%94', tr: 'Müşteri memnuniyeti (performans raporlaması)', en: 'Client satisfaction (performance reporting)' },
]

const HIZMETLER = {
  tr: [
    { ikon: '🔍', baslik: 'Google Ads & Arama Ağı', aciklama: 'Anahtar kelime stratejisi, kalite skoru optimizasyonu, akıllı teklif stratejileri ve arama niyetiyle eşleşen reklam metinleriyle maksimum ROAS.', badge: 'Core' },
    { ikon: '📱', baslik: 'Meta Ads (Facebook & Instagram)', aciklama: 'Hedef kitle segmentasyonu, creative testing, retargeting hunileri ve lookalike audience stratejileriyle ölçeklenebilir sosyal medya performansı.', badge: '' },
    { ikon: '📡', baslik: 'Programatik & Display Ağı', aciklama: 'DSP tabanlı programatik satın alma, contextual targeting ve görsel banner kampanyalarıyla geniş erişim ve marka bilinirliği.', badge: '' },
    { ikon: '🧪', baslik: 'CRO & A/B Testleri', aciklama: 'Açılış sayfası optimizasyonu, kullanıcı akışı analizi ve sistematik A/B testleriyle trafik → dönüşüm oranını artırma.', badge: 'Yüksek Etki' },
    { ikon: '⚡', baslik: 'Marketing Automation & E-posta', aciklama: 'Klaviyo, ActiveCampaign veya HubSpot ile kurulmuş davranış tabanlı e-posta serileri ve CRM entegrasyonu.', badge: '' },
    { ikon: '🤝', baslik: 'Influencer Performans Kampanyaları', aciklama: 'Ölçülebilir KPI\'lara bağlı influencer iş birlikleri, içerik üretimi ve performans komisyonu modelleri.', badge: '' },
  ],
  en: [
    { ikon: '🔍', baslik: 'Google Ads & Search Network', aciklama: 'Maximum ROAS through keyword strategy, quality score optimization, smart bidding strategies and ad copy that matches search intent.', badge: 'Core' },
    { ikon: '📱', baslik: 'Meta Ads (Facebook & Instagram)', aciklama: 'Scalable social media performance through audience segmentation, creative testing, retargeting funnels and lookalike audience strategies.', badge: '' },
    { ikon: '📡', baslik: 'Programmatic & Display Network', aciklama: 'Broad reach and brand awareness through DSP-based programmatic buying, contextual targeting and visual banner campaigns.', badge: '' },
    { ikon: '🧪', baslik: 'CRO & A/B Testing', aciklama: 'Increasing traffic → conversion rates through landing page optimization, user flow analysis and systematic A/B testing.', badge: 'High Impact' },
    { ikon: '⚡', baslik: 'Marketing Automation & Email', aciklama: 'Behavior-based email sequences and CRM integration built on Klaviyo, ActiveCampaign or HubSpot.', badge: '' },
    { ikon: '🤝', baslik: 'Influencer Performance Campaigns', aciklama: 'Measurable KPI-tied influencer partnerships, content production and performance commission models.', badge: '' },
  ],
}

const FUNNEL = {
  tr: [
    { asama: 'Farkındalık', ing: 'Awareness', metric: 'CPM, Reach, Impression', renk: '#4f46e5', aciklama: 'Hedef kitleyi tanımla. Google Display, Meta ve programatik kanallarla markanızı doğru insanlara gösterin. İçerik pazarlama ve SEO bu aşamanın organik kanadını oluşturur.' },
    { asama: 'Değerlendirme', ing: 'Consideration', metric: 'CTR, CPC, Session Quality', renk: '#0369a1', aciklama: 'İlgili ziyaretçiyi eğit. Arama ağı kampanyaları, retargeting ve açılış sayfası optimizasyonuyla nitelikli trafik çekin. Bu aşamada kalite skoru ve beklenti yönetimi kritiktir.' },
    { asama: 'Dönüşüm', ing: 'Conversion', metric: 'CVR, CPA, ROAS', renk: '#b45309', aciklama: 'Ziyaretçiyi müşteriye çevir. CRO, A/B testleri, checkout optimizasyonu ve teklif mekanikleriyle dönüşüm oranını maksimize edin.' },
    { asama: 'Elde Tutma', ing: 'Retention', metric: 'LTV, Churn Rate, NPS', renk: '#15803d', aciklama: 'Müşteriyi sadık kullanıcıya dönüştür. E-posta otomasyonu, segmentasyon ve upsell/cross-sell stratejileriyle LTV\'yi artırın.' },
    { asama: 'Yönlendirme', ing: 'Referral', metric: 'Referral Rate, Virality K', renk: '#b04003', aciklama: 'Müşteriyi büyüme motoruna çevir. Referral programları ve viral mekaniklerle düşük maliyetli yeni müşteri edinimi sağlayın.' },
  ],
  en: [
    { asama: 'Awareness', ing: 'Awareness', metric: 'CPM, Reach, Impression', renk: '#4f46e5', aciklama: 'Define the target audience. Show your brand to the right people through Google Display, Meta and programmatic channels. Content marketing and SEO form the organic wing of this stage.' },
    { asama: 'Consideration', ing: 'Consideration', metric: 'CTR, CPC, Session Quality', renk: '#0369a1', aciklama: 'Educate the interested visitor. Drive qualified traffic with search network campaigns, retargeting and landing page optimization. Quality score and expectation management are critical at this stage.' },
    { asama: 'Conversion', ing: 'Conversion', metric: 'CVR, CPA, ROAS', renk: '#b45309', aciklama: 'Convert visitors into customers. Maximize conversion rates with CRO, A/B testing, checkout optimization and offer mechanics.' },
    { asama: 'Retention', ing: 'Retention', metric: 'LTV, Churn Rate, NPS', renk: '#15803d', aciklama: 'Turn customers into loyal users. Increase LTV with email automation, segmentation and upsell/cross-sell strategies.' },
    { asama: 'Referral', ing: 'Referral', metric: 'Referral Rate, Virality K', renk: '#b04003', aciklama: 'Turn customers into growth engines. Enable low-cost new customer acquisition through referral programs and viral mechanics.' },
  ],
}

const SUREC = {
  tr: [
    { no: '01', baslik: 'Mevcut Durum Analizi & KPI Belirleme', aciklama: 'GA4, Google Ads ve Meta Ads hesaplarınızı derinlemesine analiz ederim. Mevcut CAC, ROAS, CVR ve LTV baseline\'ı tespit eder; işletme hedeflerinizle hizalanmış spesifik, ölçülebilir KPI\'lar belirlerim.' },
    { no: '02', baslik: 'Büyüme Fırsatlarını Önceliklendirme (ICE)', aciklama: 'Her büyüme fırsatını ICE (Impact-Confidence-Ease) çerçevesiyle puanlarım. En yüksek potansiyelli, en hızlı uygulanabilir aksiyonlar önce hayata geçirilir.' },
    { no: '03', baslik: 'Hızlı Deney Döngüleri (Sprint)', aciklama: '2 haftalık sprint\'lerle hipotez → test → ölçüm → iterasyon döngüsü kurarım. Her sprint\'in çıktısı bir sonrakinin girdisine dönüşür; öğrenme hızı geometrik artar.' },
    { no: '04', baslik: 'Ölçüm, Analiz & Kanal Optimizasyonu', aciklama: 'Canlı dashboard üzerinden kanal bazında performansı izlerim. Düşük performanslı kampanyaları hızla keser, yüksek ROAS\'lı segmentlere bütçe aktarırım.' },
    { no: '05', baslik: 'Ölçeklendirme & Bütçe Dağılımı', aciklama: 'Kanıtlanmış büyüme kanallarını ölçeklendiririm. Portföy yaklaşımıyla bütçeyi risk-getiri dengesine göre dağıtır, kazançların sürdürülebilir büyümeye dönüşmesini sağlarım.' },
  ],
  en: [
    { no: '01', baslik: 'Current State Analysis & KPI Setting', aciklama: 'I deeply analyze your GA4, Google Ads and Meta Ads accounts. I identify current CAC, ROAS, CVR and LTV baselines and set specific, measurable KPIs aligned with your business goals.' },
    { no: '02', baslik: 'Prioritizing Growth Opportunities (ICE)', aciklama: 'I score each growth opportunity using the ICE (Impact-Confidence-Ease) framework. The highest-potential, fastest-implementable actions are executed first.' },
    { no: '03', baslik: 'Rapid Experimentation Cycles (Sprints)', aciklama: 'I set up a hypothesis → test → measure → iteration cycle with 2-week sprints. Each sprint\'s output becomes the next one\'s input; learning velocity grows geometrically.' },
    { no: '04', baslik: 'Measurement, Analysis & Channel Optimization', aciklama: 'I monitor channel-by-channel performance on a live dashboard. I quickly cut low-performing campaigns and allocate budget to high-ROAS segments.' },
    { no: '05', baslik: 'Scaling & Budget Allocation', aciklama: 'I scale proven growth channels. Using a portfolio approach, I distribute budget according to risk-return balance and ensure gains translate into sustainable growth.' },
  ],
}

const METRIKLER = {
  tr: [
    { metrik: 'CAC', acik: 'Müşteri Edinim Maliyeti', formul: 'Toplam Pazarlama Harcaması / Kazanılan Müşteri Sayısı', iyi: '< Sektör benchmarkı', neden: 'CAC\'ı düşürmenin yolları: Hedefleme hassasiyetini artırma, kalite skoru optimizasyonu, organik+ücretli mix\'in dengelenmesi.' },
    { metrik: 'ROAS', acik: 'Reklam Harcaması Getirisi', formul: 'Reklam Geliri / Reklam Harcaması', iyi: 'E-ticaret: 4-8x+', neden: 'ROAS artırmanın yolları: Creative optimizasyonu, negatif anahtar kelime yönetimi, en iyi segmentlere yoğunlaşma.' },
    { metrik: 'CVR', acik: 'Dönüşüm Oranı', formul: 'Dönüşüm Sayısı / Tıklama Sayısı × 100', iyi: 'E-ticaret: >%2-3', neden: 'CRO çalışmaları, açılış sayfası hızı ve form optimizasyonu CVR\'yi doğrudan etkiler.' },
    { metrik: 'LTV', acik: 'Müşteri Yaşam Boyu Değeri', formul: 'Ort. Sipariş × Satın Alma Frekansı × Müşteri Ömrü', iyi: 'LTV:CAC > 3:1', neden: 'LTV\'yi artırmak için e-posta otomasyon, upsell programları ve retention kampanyaları kritiktir.' },
    { metrik: 'CPA', acik: 'Edinim Başına Maliyet', formul: 'Toplam Harcama / Dönüşüm Sayısı', iyi: '< LTV × %30', neden: 'Target CPA teklif stratejisi ve hedef kitle kalitesi CPA\'yı belirleyen iki temel faktördür.' },
    { metrik: 'CTR', acik: 'Tıklama Oranı', formul: 'Tıklama / Gösterim × 100', iyi: 'Arama: >%5-8', neden: 'Yüksek CTR kalite skoru artırır, CPC\'yi düşürür. Başlık ve uzantı optimizasyonu kritiktir.' },
  ],
  en: [
    { metrik: 'CAC', acik: 'Customer Acquisition Cost', formul: 'Total Marketing Spend / Customers Acquired', iyi: '< Industry benchmark', neden: 'Ways to reduce CAC: Increasing targeting precision, quality score optimization, balancing organic+paid mix.' },
    { metrik: 'ROAS', acik: 'Return on Ad Spend', formul: 'Ad Revenue / Ad Spend', iyi: 'E-commerce: 4-8x+', neden: 'Ways to increase ROAS: Creative optimization, negative keyword management, concentration on best segments.' },
    { metrik: 'CVR', acik: 'Conversion Rate', formul: 'Conversions / Clicks × 100', iyi: 'E-commerce: >2-3%', neden: 'CRO work, landing page speed and form optimization directly impact CVR.' },
    { metrik: 'LTV', acik: 'Customer Lifetime Value', formul: 'Avg. Order × Purchase Frequency × Customer Lifespan', iyi: 'LTV:CAC > 3:1', neden: 'Email automation, upsell programs and retention campaigns are critical for increasing LTV.' },
    { metrik: 'CPA', acik: 'Cost Per Acquisition', formul: 'Total Spend / Conversions', iyi: '< LTV × 30%', neden: 'Target CPA bidding strategy and audience quality are the two key factors determining CPA.' },
    { metrik: 'CTR', acik: 'Click-Through Rate', formul: 'Clicks / Impressions × 100', iyi: 'Search: >5-8%', neden: 'High CTR boosts quality score, reducing CPC. Headline and extension optimization are critical.' },
  ],
}

const SEKTORLER = {
  tr: [
    { ikon: '🛍️', baslik: 'E-Ticaret & D2C Markalar', aciklama: 'Google Shopping, Meta katalog kampanyaları, sepet terk e-postası ve CLV optimizasyonu. D2C markaların ölçeklenmesi için kanıtlanmış büyüme playbook\'u.' },
    { ikon: '💻', baslik: 'SaaS & PLG Ürünleri', aciklama: 'Product-Led Growth çerçevesinde freemium-to-paid dönüşüm optimizasyonu, activation metriklerini iyileştirme ve PQL (Product Qualified Lead) stratejisi.' },
    { ikon: '🚀', baslik: 'Startup\'lar için Hızlı Büyüme', aciklama: 'Sınırlı bütçeyle maksimum büyüme için kanal keşif süreci, product-market fit testleri ve ilk 90 günlük growth playbook uygulaması.' },
    { ikon: '🏢', baslik: 'Kurumsal Performans Dönüşümü', aciklama: 'Mevcut ajans yönetimi denetimi, in-house ekip eğitimi, attribution modeli kurulumu ve enterprise-grade raporlama altyapısı.' },
  ],
  en: [
    { ikon: '🛍️', baslik: 'E-Commerce & D2C Brands', aciklama: 'Google Shopping, Meta catalog campaigns, cart abandonment email and CLV optimization. Proven growth playbook for scaling D2C brands.' },
    { ikon: '💻', baslik: 'SaaS & PLG Products', aciklama: 'Freemium-to-paid conversion optimization within a Product-Led Growth framework, improving activation metrics and PQL (Product Qualified Lead) strategy.' },
    { ikon: '🚀', baslik: 'Startups: Rapid Growth Playbook', aciklama: 'Channel discovery process, product-market fit testing and first-90-day growth playbook implementation for maximum growth on a limited budget.' },
    { ikon: '🏢', baslik: 'Enterprise Performance Transformation', aciklama: 'Current agency management audit, in-house team training, attribution model setup and enterprise-grade reporting infrastructure.' },
  ],
}

const PAKETLER = {
  tr: [
    { isim: 'Starter', fiyat: 'Teklif Al', aciklama: 'Tek kanal odaklı başlangıç paketi', ozellikler: ['1 reklam kanalı yönetimi', 'Aylık performans raporu', 'GA4 kurulumu & hedef takibi', 'Temel CRO denetimi', 'E-posta desteği'], renk: '#0369a1', popular: false },
    { isim: 'Growth', fiyat: 'Teklif Al', aciklama: 'Çok kanallı performans ve dönüşüm', ozellikler: ['2-3 kanal yönetimi (Google + Meta)', 'Haftalık optimizasyon & rapor', 'A/B test kurulumu', 'Landing page CRO', 'Marketing automation kurulumu', 'Haftalık görüşme'], renk: '#b04003', popular: true },
    { isim: 'Scale', fiyat: 'Teklif Al', aciklama: 'Tam kapsamlı growth & performans', ozellikler: ['Sınırsız kanal yönetimi', 'Günlük optimizasyon', 'Canlı performans dashboard', 'Tam funnel CRO & A/B test', 'Growth sprint metodolojisi', 'Dedicated büyüme danışmanı'], renk: '#15803d', popular: false },
  ],
  en: [
    { isim: 'Starter', fiyat: 'Get a Quote', aciklama: 'Single-channel focused starter package', ozellikler: ['1 ad channel management', 'Monthly performance report', 'GA4 setup & goal tracking', 'Basic CRO audit', 'Email support'], renk: '#0369a1', popular: false },
    { isim: 'Growth', fiyat: 'Get a Quote', aciklama: 'Multi-channel performance and conversion', ozellikler: ['2-3 channel management (Google + Meta)', 'Weekly optimization & reporting', 'A/B test setup', 'Landing page CRO', 'Marketing automation setup', 'Weekly meeting'], renk: '#b04003', popular: true },
    { isim: 'Scale', fiyat: 'Get a Quote', aciklama: 'Full-scope growth & performance', ozellikler: ['Unlimited channel management', 'Daily optimization', 'Live performance dashboard', 'Full funnel CRO & A/B test', 'Growth sprint methodology', 'Dedicated growth advisor'], renk: '#15803d', popular: false },
  ],
}

const FAQS = {
  tr: [
    { s: 'Performans pazarlama bütçesi ne kadar olmalıdır?', c: 'Minimum etkili bütçe sektöre ve hedefe göre değişir. Arama ağı kampanyaları için aylık 5.000-10.000 TL başlangıç noktasıdır; Meta Ads için 3.000-8.000 TL. Bütçeyi belirleyen temel faktör hedef CPA ve beklenen hacimdir. İlk görüşmede sektörünüze özgü benchmark\'ları paylaşırım.' },
    { s: 'Google Ads mi, Meta Ads mi: Hangisi daha etkilidir?', c: 'İkisi farklı aşamalara hizmet eder. Google Ads, mevcut talebi yakalar, arayan kişiye anında ulaşırsınız. Meta Ads yeni talep yaratır, henüz aramayan ama ilgi duyabilecek kitleye ulaşırsınız. En etkili strateji ikisini birlikte uygulamaktır.' },
    { s: 'CRO çalışmaları ne zaman sonuç verir?', c: 'İlk A/B testleri genellikle 2-4 haftada istatistiksel anlamlılığa ulaşır. Anlamlı CVR iyileşmeleri 4-8 haftada görülmeye başlar. Büyük landing page revizyonları 4 hafta içinde net sonuç gösterir.' },
    { s: 'Growth ajansı ile çalışmaya nasıl başlanır?', c: 'İlk adım ücretsiz bir büyüme denetimidir. GA4, reklam hesapları ve mevcut funnel yapınızı incelerim, en büyük büyüme fırsatlarını tespit ederim ve somut bir aksiyon planı sunarım.' },
  ],
  en: [
    { s: 'How much should a performance marketing budget be?', c: 'Minimum effective budget varies by industry and goal. 5,000-10,000 TRY/month is a starting point for search network campaigns; 3,000-8,000 TRY for Meta Ads. The key factors determining budget are target CPA and expected volume. I share industry-specific benchmarks in the first meeting.' },
    { s: 'Google Ads vs. Meta Ads: Which is more effective?', c: 'They serve different stages. Google Ads captures existing demand: you reach people who are actively searching. Meta Ads creates new demand: you reach audiences who haven\'t searched yet but might be interested. The most effective strategy uses both together.' },
    { s: 'When do CRO results appear?', c: 'Initial A/B tests typically reach statistical significance in 2-4 weeks. Meaningful CVR improvements start appearing at 4-8 weeks. Major landing page revisions show clear results within 4 weeks.' },
    { s: 'How do you start working with a growth agency?', c: 'The first step is a free growth audit. I review your GA4, ad accounts and existing funnel structure, identify the biggest growth opportunities and present a concrete action plan.' },
  ],
}

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktifFaq, setAktifFaq] = useState(null)
  const [aktifSurec, setAktifSurec] = useState(0)
  const [aktifFunnel, setAktifFunnel] = useState(0)
  const [aktifMetrik, setAktifMetrik] = useState(0)

  const hizmetler = isEn ? HIZMETLER.en : HIZMETLER.tr
  const surec = isEn ? SUREC.en : SUREC.tr
  const faqlar = isEn ? FAQS.en : FAQS.tr
  const sektorler = isEn ? SEKTORLER.en : SEKTORLER.tr
  const paketler = isEn ? PAKETLER.en : PAKETLER.tr
  const funnel = isEn ? FUNNEL.en : FUNNEL.tr
  const metrikler = isEn ? METRIKLER.en : METRIKLER.tr

  const t = isEn ? {
    badge: 'PERFORMANCE & GROWTH',
    h1a: 'Performance Marketing & Growth Services:',
    h1b: 'Strategic Approach for Measurable Growth',
    h1alt: 'Data-Driven Growth Strategies in Performance Marketing',
    desc: 'Not all marketing spend is equal. I build performance marketing systems where every dollar is accountable: tracked, optimized and scaled based on real ROI data.',
    btn1: 'Get a Free Growth Audit →', btn2: 'View Results',
    what_h2: 'What is Performance Marketing and Why is It Critical?',
    what_p1: 'Performance marketing is a results-based approach where you only pay for measurable outcomes: clicks, conversions, leads or sales. Unlike traditional advertising (pay to be seen), performance marketing is pay-to-perform.',
    what_p2: 'The shift matters because it completely changes accountability. Every campaign has a clear success metric. Every budget decision is justified by data. Every channel earns its place by delivering measurable ROI.',
    diff_h3: 'Performance Marketing vs. Traditional Advertising',
    roi_h3: 'The Core Components of ROI-Focused Growth',
    roi_points: ['Data infrastructure (GA4, attribution, pixels)', 'Funnel-mapped campaign architecture', 'Systematic testing and iteration', 'Cross-channel optimization and budget fluidity'],
    growth_h3: 'Growth Hacking vs. Growth Marketing',
    growth_p: 'Growth hacking focuses on rapid, often short-term experiments to find what works. Growth marketing takes those experiments and builds sustainable systems around the winners. The latter is what creates compounding returns, and it\'s what we do.',
    funnel_h2: 'Growth Funnel: From Acquisition to Retention',
    hizmetler_h2: 'Our Performance & Growth Services',
    surec_h2: 'How Our Growth Strategy Works',
    metrik_h2: 'Core Metrics: What We Measure & How We Report',
    metrik_attr_h3: 'Attribution Models: Last Click vs. Data-Driven',
    metrik_attr_p: 'Last-click attribution gives 100% credit to the final touchpoint, and systematically undervalues top-of-funnel channels like display and social. Data-driven attribution (DDA) distributes credit across all touchpoints based on actual conversion data. We use DDA by default and build reporting that shows the true value of every channel.',
    metrik_dash_h3: 'Live Dashboard & Weekly Reporting',
    metrik_dash_p: 'You get access to a live dashboard showing all key metrics in real time. Weekly reports highlight what changed, why it changed and what we\'re doing about it. No vanity metrics, only data that connects to business outcomes.',
    sektor_h2: 'Which Businesses Benefit Most?',
    faq_h2: 'Frequently Asked Questions',
    cta_h2: 'Explore Our Performance & Growth Packages',
    cta_desc: 'Start with a free growth audit. I\'ll identify your biggest growth opportunities and show you exactly what a custom performance strategy would look like.',
    cta_btn: 'Start Free Growth Audit →',
    popular_badge: 'Most Popular',
    breadcrumb: ['Home', 'Services', 'Performance & Growth'],
    diff_rows: [
      ['Payment model', 'Pay for exposure', 'Pay for results'],
      ['Accountability', 'Brand lift, impressions', 'CAC, ROAS, CVR'],
      ['Optimization', 'Post-campaign analysis', 'Real-time, continuous'],
      ['Budget control', 'Fixed spend', 'Dynamic, ROI-driven'],
    ],
    diff_cols: ['Dimension', 'Traditional Advertising', 'Performance Marketing'],
  } : {
    badge: 'PERFORMANS & GROWTH',
    h1a: 'Performans Pazarlama & Growth Hizmetleri:',
    h1b: 'Ölçülebilir Büyüme İçin Stratejik Yaklaşım',
    h1alt: 'Performans Pazarlamada Veriye Dayalı Büyüme Stratejileri',
    desc: 'Her pazarlama harcaması eşit değildir. Her lira\'nın hesabının verildiği, gerçek ROI verisine göre izlenen, optimize edilen ve ölçeklendirilen performans pazarlama sistemleri kuruyorum.',
    btn1: 'Ücretsiz Büyüme Analizi Al →', btn2: 'Sonuçları Gör',
    what_h2: 'Performans Pazarlama Nedir ve Neden Kritiktir?',
    what_p1: 'Performans pazarlama, yalnızca ölçülebilir sonuçlar için ödeme yaptığınız sonuç odaklı bir yaklaşımdır: tıklama, dönüşüm, potansiyel müşteri veya satış. Geleneksel reklamcılığın aksine (görünmek için öde), performans pazarlama performans için öde prensibiyle çalışır.',
    what_p2: 'Bu dönüşüm önemlidir çünkü hesap verebilirliği tamamen değiştirir. Her kampanyanın net bir başarı metriği vardır. Her bütçe kararı veriyle gerekçelenir. Her kanal, ölçülebilir ROI sunarak yerini kazanır.',
    diff_h3: 'Performans Pazarlama ile Geleneksel Reklamcılığın Farkı',
    roi_h3: 'ROI Odaklı Büyümenin Temel Bileşenleri',
    roi_points: ['Veri altyapısı (GA4, attribution, pixel\'lar)', 'Funnel haritasıyla eşleştirilmiş kampanya mimarisi', 'Sistematik test ve iterasyon', 'Çapraz kanal optimizasyonu ve dinamik bütçe yönetimi'],
    growth_h3: 'Growth Hacking ile Growth Marketing Arasındaki Ayrım',
    growth_p: 'Growth hacking, neyin işe yaradığını bulmak için hızlı, genellikle kısa vadeli deneyler yapar. Growth marketing bu deneyleri alır ve kazananlar etrafında sürdürülebilir sistemler inşa eder. İkincisi bileşik getiriler yaratır ve biz tam bunu yapıyoruz.',
    funnel_h2: 'Growth Funnel: Edinimden Elde Tutmaya Tüm Süreç',
    hizmetler_h2: 'Performans & Growth Hizmetlerimiz',
    surec_h2: 'Growth Stratejimizin Çalışma Süreci',
    metrik_h2: 'Temel Metrikler: Neyi Ölçüyor, Nasıl Raporluyoruz?',
    metrik_attr_h3: 'Attribution Modelleri: Son Tıklama mı, Veri Odaklı mı?',
    metrik_attr_p: 'Son tıklama attribution, tüm krediyi son temas noktasına verir ve sistematik olarak display ve sosyal gibi funnel üstü kanalların değerini küçümser. Veri odaklı attribution (DDA), gerçek dönüşüm verilerine dayalı olarak krediyi tüm temas noktalarına dağıtır. DDA\'yı varsayılan olarak kullanır ve her kanalın gerçek değerini gösteren raporlama yaparız.',
    metrik_dash_h3: 'Canlı Dashboard & Haftalık Raporlama Süreci',
    metrik_dash_p: 'Tüm temel metrikleri gerçek zamanlı olarak gösteren canlı bir dashboard\'a erişirsiniz. Haftalık raporlar neyin değiştiğini, neden değiştiğini ve bu konuda ne yaptığımızı özetler. Boş metrik yok, yalnızca iş sonuçlarıyla bağlantılı veriler.',
    sektor_h2: 'Hangi İşletmeler En Çok Yararlanır?',
    faq_h2: 'Sıkça Sorulan Sorular',
    cta_h2: 'Performans & Growth Paketlerimizi Keşfedin',
    cta_desc: 'Ücretsiz bir büyüme denetimiyle başlayın. En büyük büyüme fırsatlarınızı belirler ve özel bir performans stratejisinin nasıl görüneceğini tam olarak gösteririm.',
    cta_btn: 'Ücretsiz Büyüme Analizi Başlat →',
    popular_badge: 'En Popüler',
    breadcrumb: ['Ana Sayfa', 'Hizmetler', 'Performans & Growth'],
    diff_rows: [
      ['Ödeme modeli', 'Görünmek için öde', 'Sonuç için öde'],
      ['Hesap verebilirlik', 'Marka bilinirliği, görüntüleme', 'CAC, ROAS, CVR'],
      ['Optimizasyon', 'Kampanya sonrası analiz', 'Gerçek zamanlı, sürekli'],
      ['Bütçe kontrolü', 'Sabit harcama', 'Dinamik, ROI odaklı'],
    ],
    diff_cols: ['Boyut', 'Geleneksel Reklamcılık', 'Performans Pazarlama'],
  }

  return (
    <>
      <Head>
        <title>{isEn ? 'Performance Marketing & Growth Consulting' : 'Performans Pazarlama ve Growth Danışmanlığı'}</title>
        <meta name="description" content={isEn ? 'Performance marketing and growth consulting across Google Ads, Meta Ads, CRO and marketing automation for measurable ROI and steady customer growth.' : 'Google Ads, Meta Ads, CRO ve marketing automation ile performans pazarlama danışmanlığı. Ölçülebilir ROI ve sürdürülebilir müşteri büyümesi sağlayın.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/performance-growth' : 'https://fatihemincakiroglu.com/performans'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqlar.map(f=>({ "@type":"Question","name":f.s,"acceptedAnswer":{"@type":"Answer","text":f.c} }))}) }} />
      </Head>

      <div className={__si.slfxj13}>

        {/* BREADCRUMB */}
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
        <section className={__si.sJ1x8YZ} style={{ position: 'relative' }}>
          <div className={__si.sl6kAO0} style={{ position: 'absolute' }} />
          <div className={__si.sGP8Nxh} style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 360px' }}>
            <div>
              <div className={__si.s3sqgxt}>{t.badge}</div>
              <h1 className={__si.swryltP}>
                <span className={__si.sTXsyT9}>{t.h1a}</span>{' '}
                <span className={__si.sHb92GJ}>{t.h1b}</span>
              </h1>
              <p className={__si.sldSjno}>{t.h1alt}</p>
              <p className={__si.s23vkxi}>{t.desc}</p>
              <div className={__si.sRpnaax}>
                <Link className={__si.sGZARxj} href={isEn ? '/en/contact' : '/iletisim'}>{t.btn1}</Link>
                <Link className={__si.slp5OWJ} href={isEn ? '/en/case-studies' : '/vakalar'}>{t.btn2}</Link>
              </div>
            </div>
            <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {ISTATISTIKLER.map((s, i) => (
                <div className={__si.s8cEh2U} key={i}>
                  <div className={__si.sVqAhwe} style={{ color: i % 2 === 0 ? 'var(--orange)' : '#a5b4fc' }}>{s.rakam}</div>
                  <div className={__si.sSJNNH1}>{isEn ? s.en : s.tr}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PERFORMANS NEDİR ─── */}
        <section className={__si.sswmZxx}>
          <div className={__si.swj1Pn6}>
            <div className={__si.seOZhbr} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <div className={__si.sX7QzrI}>
                  <div className={__si.sARuLxF} />
                  <span className={__si.suoKjFY}>PERFORMANCE</span>
                </div>
                <h2 className={__si.sWDDxY3}>{t.what_h2}</h2>
                <p className={__si.seQ68T1}>{t.what_p1}</p>
                <p className={__si.sfAimxH}>{t.what_p2}</p>
                <div className={__si.sVZxIOX}>
                  <h3 className={__si.sY4Beb9}>{t.growth_h3}</h3>
                  <p className={__si.sK8t04X}>{t.growth_p}</p>
                </div>
                <div>
                  <h3 className={__si.s858Zpx}>
                    <span className={__si.sSfFElB} />{t.roi_h3}
                  </h3>
                  {t.roi_points.map((p, i) => (
                    <div className={__si.sn5BatD} key={i}>
                      <span className={__si.ssf8IK3}>→</span> {p}
                    </div>
                  ))}
                </div>
              </div>

              {/* Karşılaştırma tablosu */}
              <div>
                <h3 className={__si.s5x9ax3}>{t.diff_h3}</h3>
                <div className={__si.s66Grxj}>
                  <table className={__si.stGgHji}>
                    <thead>
                      <tr className={__si.s8VZrsn}>
                        {t.diff_cols.map((col, i) => (
                          <th className={__si.sqoEclN} key={i} style={{ color: i === 2 ? 'var(--orange-acik)' : '#9ca3af' }}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {t.diff_rows.map((satir, i) => (
                        <tr className={__si.saOtRYi} key={i} style={{ background: i % 2 === 0 ? '#fff' : '#faf9f7' }}>
                          <td className={__si.sOVd6ra}>{satir[0]}</td>
                          <td className={__si.sh5dJYr}>{satir[1]}</td>
                          <td className={__si.sIzWS3G}>{satir[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── GROWTH FUNNEL ─── */}
        <section className={__si.sBmDvPW}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.szojPKo}>{t.funnel_h2}</h2>
            <div className={__si.svmvwxC} style={{ display: 'grid', gridTemplateColumns: '240px 1fr' }}>
              {/* Funnel seçici */}
              <div className={__si.sYg4ipO}>
                {funnel.map((f, i) => (
                  <button key={i} onClick={() => setAktifFunnel(i)} style={{ padding: '14px 18px', borderRadius: '10px', border: 'none', cursor: 'pointer', background: aktifFunnel === i ? f.renk : '#fff', color: aktifFunnel === i ? '#fff' : '#555', fontWeight: aktifFunnel === i ? 700 : 500, fontSize: '14px', fontFamily: 'var(--font-body)', textAlign: 'left', border: aktifFunnel === i ? 'none' : '1px solid #eee', transition: 'all 0.15s', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{f.asama}</span>
                    {aktifFunnel === i && <span className={__si.sfaToIf}>→</span>}
                  </button>
                ))}
              </div>
              {/* Funnel detay */}
              <div className={__si.s7xHgZJ} style={{ borderLeft: `4px solid ${funnel[aktifFunnel].renk}` }}>
                <div className={__si.sLKx8qg}>
                  <div className={__si.s30wsG1} style={{ color: funnel[aktifFunnel].renk }}>{funnel[aktifFunnel].asama}</div>
                  <div className={__si.sWAezTa} style={{ borderRadius: '20px', background: funnel[aktifFunnel].renk + '15', border: `1px solid ${funnel[aktifFunnel].renk}30`, color: funnel[aktifFunnel].renk }}>{funnel[aktifFunnel].metric}</div>
                </div>
                <p className={__si.s1pgTPV}>{funnel[aktifFunnel].aciklama}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── HİZMETLER ─── */}
        <section className={__si.ss46Qtk}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.szojPKo}>{t.hizmetler_h2}</h2>
            <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {hizmetler.map((h, i) => (
                <div className={__si.sXWwhjf} key={i} style={{ position: 'relative' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(232,86,10,0.1)'; e.currentTarget.style.borderColor = 'rgba(232,86,10,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#faf9f7'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#ede8e0'; e.currentTarget.style.transform = 'none' }}>
                  {h.badge && <span className={__si.sQx7g0M} style={{ position: 'absolute', top: '16px' }}>{h.badge}</span>}
                  <div className={__si.sc54qjx}>{h.ikon}</div>
                  <h3 className={__si.stBqJnO}>{h.baslik}</h3>
                  <p className={__si.sAtTliM}>{h.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SÜREÇ ─── */}
        <section className={__si.s9aIrv2}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.sFrC3S5}>{t.surec_h2}</h2>
            <div className={__si.sbFhwj8}>
              {surec.map((s, i) => (
                <button className={__si.sFM1M0v} key={i} onClick={() => setAktifSurec(i)} style={{ background: aktifSurec === i ? 'var(--orange)' : 'rgba(255,255,255,0.06)', color: aktifSurec === i ? '#fff' : '#9ca3af' }}>
                  {s.no}
                </button>
              ))}
            </div>
            <div className={__si.sjP8qfL}>
              <div className={__si.su0teUh}>{surec[aktifSurec].no}</div>
              <h3 className={__si.s8xttl5}>{surec[aktifSurec].baslik}</h3>
              <p className={__si.sDMjjHS}>{surec[aktifSurec].aciklama}</p>
            </div>
          </div>
        </section>

        {/* ─── METRİKLER ─── */}
        <section className={__si.ss46Qtk}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.szojPKo}>{t.metrik_h2}</h2>
            {/* Metrik seçici */}
            <div className={__si.sNK1dVK}>
              {metrikler.map((m, i) => (
                <button className={__si.sx8zDVK} key={i} onClick={() => setAktifMetrik(i)} style={{ borderRadius: '8px', border: aktifMetrik === i ? 'none' : '1px solid #eee', background: aktifMetrik === i ? '#111' : '#fff', color: aktifMetrik === i ? '#fff' : '#555' }}>
                  {m.metrik}
                </button>
              ))}
            </div>
            <div className={__si.sgb1Ffx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
              <div>
                <div className={__si.sTFLjTR}>{isEn ? 'METRIC' : 'METRİK'}</div>
                <div className={__si.sqa91pn}>{metrikler[aktifMetrik].metrik}</div>
                <div className={__si.sdB0Htt}>{metrikler[aktifMetrik].acik}</div>
              </div>
              <div>
                <div className={__si.sTFLjTR}>{isEn ? 'FORMULA' : 'FORMÜL'}</div>
                <div className={__si.sYO4elf}>{metrikler[aktifMetrik].formul}</div>
              </div>
              <div>
                <div className={__si.sTFLjTR}>{isEn ? 'TARGET' : 'HEDEF'}</div>
                <div className={__si.s7j0MYq}>{metrikler[aktifMetrik].iyi}</div>
                <p className={__si.sCWjaJG}>{metrikler[aktifMetrik].neden}</p>
              </div>
            </div>

            {/* Attribution & Dashboard */}
            <div className={__si.sZAcFvi} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {[
                { h3: t.metrik_attr_h3, p: t.metrik_attr_p, ikon: '📊' },
                { h3: t.metrik_dash_h3, p: t.metrik_dash_p, ikon: '📈' },
              ].map((item, i) => (
                <div className={__si.sczoeCw} key={i}>
                  <div className={__si.sb50glr}>{item.ikon}</div>
                  <h3 className={__si.sKFn5jn}>{item.h3}</h3>
                  <p className={__si.sK8t04X}>{item.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SEKTÖRLER ─── */}
        <section className={__si.sBmDvPW}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.sCnq6NJ}>{t.sektor_h2}</h2>
            <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {sektorler.map((s, i) => (
                <div className={__si.sjItylq} key={i}>
                  <div className={__si.sKdoLjd}>{s.ikon}</div>
                  <div>
                    <h3 className={__si.swzTm5w}>{s.baslik}</h3>
                    <p className={__si.sEGxTcz}>{s.aciklama}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SSS ─── */}
        <section className={__si.ss46Qtk}>
          <div className={__si.sdMxFex}>
            <h2 className={__si.sxdZa6n}>{t.faq_h2}</h2>
            <div className={__si.skFQ7HG}>
              {faqlar.map((f, i) => (
                <div className={__si.sOxsP7M} key={i}>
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
        <IlgiliRehberler sluglar={['seo-raporlama', 'e-ticaret-seo', 'anahtar-kelime-arastirmasi']} isEn={isEn} stil={{ padding: '56px 16px 24px' }} />
        {/* ─── PAKETLER & CTA ─── */}
        <section className={__si.sxlauDQ}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.shgVDnj}>{t.cta_h2}</h2>
            <p className={__si.siEfFMM}>{t.cta_desc}</p>
            <div className={__si.snOLb7A} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {paketler.map((p, i) => (
                <div className={__si.s7Brcnc} key={i} style={{ borderRadius: '20px', border: p.popular ? `2px solid ${p.renk}` : '1px solid #eee', position: 'relative', boxShadow: p.popular ? `0 8px 32px ${p.renk}25` : 'none' }}>
                  {p.popular && <div className={__si.sMd5pQG} style={{ position: 'absolute', top: '-14px', background: p.renk }}>{t.popular_badge}</div>}
                  <h3 className={__si.s5iyiIj}>{p.isim}</h3>
                  <p className={__si.sColjQp}>{p.aciklama}</p>
                  <div className={__si.sCHSljs} style={{ color: p.renk }}>{p.fiyat}</div>
                  <div className={__si.sYFxUxk}>
                    {p.ozellikler.map((o, j) => (
                      <div className={__si.spUlyxR} key={j}>
                        <span className={__si.sXbddTU} style={{ color: p.renk }}>✓</span> {o}
                      </div>
                    ))}
                  </div>
                  <Link className={__si.srRDsgk} href={isEn ? '/en/contact' : '/iletisim'} style={{ borderRadius: '8px', background: p.popular ? p.renk : '#f8f7f5', color: p.popular ? '#fff' : '#333', border: p.popular ? 'none' : '1px solid #eee' }}>
                    {isEn ? 'Get a Quote' : 'Teklif Al'}
                  </Link>
                </div>
              ))}
            </div>
            <div className={__si.sHzvmsX}>
              <div className={__si.sTtLM4Z}>📊</div>
              <h3 className={__si.sfGq7iV}>
                {isEn ? 'Not sure which package is right?' : 'Hangi paketin doğru olduğundan emin değil misiniz?'}
              </h3>
              <p className={__si.srleR26}>
                {isEn ? 'Fill out the form for a free growth audit and I\'ll recommend the ideal setup for your goals.' : 'Ücretsiz büyüme denetimi için formu doldurun, hedeflerinize göre ideal kurulumu önereceğim.'}
              </p>
              <Link className={__si.sVMfjj7} href={isEn ? '/en/contact' : '/iletisim'}>
                {t.cta_btn}
              </Link>
            </div>
          </div>
        </section>

      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          section > div { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; }
          section { padding-left: 16px !important; padding-right: 16px !important; }
        }
      ` }} />
    </>
  )
}
