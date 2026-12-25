import __si from '../styles/si/pages/backlink.module.css'
import Link from 'next/link';
import IlgiliRehberler from '../components/IlgiliRehberler';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';

const LINK_TURLERI = {
  tr: [
    { tur: 'Editoryal Link', aciklama: 'Gazeteciler ve blog yazarlarının içeriğinizi kaynak olarak gösterdiği doğal linkler', deger: 10, renk: '#15803d' },
    { tur: 'Misafir Yazarlık', aciklama: 'Sektör yayınlarında yazdığınız makalelerde yer alan linkler', deger: 7, renk: '#0369a1' },
    { tur: 'Dizin Linkleri', aciklama: 'Nişe özel otoriter rehber ve dizinlerden gelen linkler', deger: 4, renk: '#b45309' },
    { tur: 'Forum/Topluluk', aciklama: 'Reddit, Quora gibi platformlardaki bağlamsal linkler', deger: 2, renk: '#7c3aed' },
    { tur: 'PBN / Ücretli', aciklama: 'Satın alınan veya link çiftliği kaynaklı riskli linkler', deger: -3, renk: '#b91c1c' },
  ],
  en: [
    { tur: 'Editorial Link', aciklama: 'Natural links where journalists and bloggers cite your content as a source', deger: 10, renk: '#15803d' },
    { tur: 'Guest Post', aciklama: 'Links in articles you write for industry publications', deger: 7, renk: '#0369a1' },
    { tur: 'Directory Links', aciklama: 'Links from authoritative niche-specific guides and directories', deger: 4, renk: '#b45309' },
    { tur: 'Forum/Community', aciklama: 'Contextual links on platforms like Reddit and Quora', deger: 2, renk: '#7c3aed' },
    { tur: 'PBN / Paid', aciklama: 'Risky links from purchased sources or link farms', deger: -3, renk: '#b91c1c' },
  ],
}

const HIZMETLER = {
  tr: [
    { ikon: '📰', baslik: 'Editoryal ve Kazanılmış Link Building', aciklama: 'Orijinal araştırma, veri ve haber değeri taşıyan içeriklerle gazeteci ve blog yazarlarından organik backlink kazanımı.', badge: 'En Değerli' },
    { ikon: '📡', baslik: 'Media Outreach', aciklama: 'Sektör medyasına, haber sitelerine ve etki alanı yüksek yayınlara sistematik ulaşım ve yayın süreci yönetimi.', badge: '' },
    { ikon: '✍️', baslik: 'Guest Post Stratejisi', aciklama: 'Nişle alakalı, otoriter sitelerde yayınlanan yüksek kaliteli konuk makaleleriyle backlink ve marka görünürlüğü.', badge: '' },
    { ikon: '🔍', baslik: 'Rakip Backlink Analizi', aciklama: 'Rakiplerinizin tüm backlink profilini analiz edip sizin eksik olduğunuz kaynaklara yönelik hedefli outreach stratejisi.', badge: '' },
    { ikon: '🔗', baslik: 'Broken Link Building', aciklama: 'Hedef sitelerdeki kırık dış linkleri tespit edip içeriğinizi alternatif kaynak olarak önerme stratejisi.', badge: 'Yüksek Dönüşüm' },
    { ikon: '📁', baslik: 'Niş Dizin & Sektörel Linkler', aciklama: 'Sektörünüze özel otoriter rehber, dernek ve platform listelerine kayıt ve citation inşası.', badge: '' },
  ],
  en: [
    { ikon: '📰', baslik: 'Editorial & Earned Link Building', aciklama: 'Earning organic backlinks from journalists and bloggers through original research, data and newsworthy content.', badge: 'Most Valuable' },
    { ikon: '📡', baslik: 'Media Outreach', aciklama: 'Systematic outreach to industry media, news sites and high-authority publications with full publication process management.', badge: '' },
    { ikon: '✍️', baslik: 'Guest Post Strategy', aciklama: 'Backlinks and brand visibility through high-quality guest articles published on authoritative, niche-relevant sites.', badge: '' },
    { ikon: '🔍', baslik: 'Competitor Backlink Analysis', aciklama: 'Analyzing your competitors\' full backlink profile and building a targeted outreach strategy toward sources you\'re missing.', badge: '' },
    { ikon: '🔗', baslik: 'Broken Link Building', aciklama: 'Identifying broken external links on target sites and proposing your content as the alternative source.', badge: 'High Conversion' },
    { ikon: '📁', baslik: 'Niche Directory & Sector Links', aciklama: 'Registration and citation building in authoritative industry-specific guides, associations and platforms.', badge: '' },
  ],
}

const SUREC_ADIMLARI = {
  tr: [
    { no: '01', baslik: 'Hedef ve Rakip Analizi', aciklama: 'Mevcut backlink profilinizi, rakiplerinizin link kaynaklarını ve sektördeki otorite sitelerini kapsamlı biçimde analiz ederim. Ahrefs ve SEMrush\'la link gap tespiti yaparım.' },
    { no: '02', baslik: 'İçerik & Haber Açısı', aciklama: 'Gazeteci ve blog yazarlarının bağlantı kurmak isteyeceği, haber değeri taşıyan içerik fikirleri geliştiririm. Araştırma, anket, infografik veya uzman görüşü formatları belirlenir.' },
    { no: '03', baslik: 'Medya & Site Listesi', aciklama: 'Hedef kitleyle örtüşen, yüksek domain authority\'ye sahip siteleri ve gazetecileri listelerim. Her hedef için kişiselleştirilmiş iletişim stratejisi planlarım.' },
    { no: '04', baslik: 'Outreach & Yayın', aciklama: 'Editörlere, gazetecilere ve blog yazarlarına kişiselleştirilmiş ulaşım e-postaları gönderirim. Takip sürecini yönetir, yayın onaylarını takip ederim.' },
    { no: '05', baslik: 'Raporlama & Etki Ölçümü', aciklama: 'Kazanılan linkleri, domain authority değişimini, organik trafik etkisini ve sıralama gelişimini aylık raporlarla paylaşırım.' },
  ],
  en: [
    { no: '01', baslik: 'Target & Competitor Analysis', aciklama: 'I comprehensively analyze your existing backlink profile, competitor link sources and authoritative sites in your industry. I identify link gaps with Ahrefs and SEMrush.' },
    { no: '02', baslik: 'Content & News Angle', aciklama: 'I develop newsworthy content ideas that journalists and bloggers will want to link to. Research, surveys, infographics or expert opinion formats are determined.' },
    { no: '03', baslik: 'Media & Site List', aciklama: 'I list sites and journalists with high domain authority that align with your target audience. I plan a personalized communication strategy for each target.' },
    { no: '04', baslik: 'Outreach & Publication', aciklama: 'I send personalized outreach emails to editors, journalists and bloggers. I manage the follow-up process and track publication approvals.' },
    { no: '05', baslik: 'Reporting & Impact Measurement', aciklama: 'I share earned links, domain authority changes, organic traffic impact and ranking improvements through monthly reports.' },
  ],
}

const SEKTORLER = {
  tr: [
    { ikon: '🛍️', baslik: 'E-Ticaret & Marka', detay: 'Ürün kategorileri, marka PR kampanyaları ve influencer kaynaklı editoryal linkler. Yüksek rekabetli anahtar kelimelerde ürün sayfası sıralaması için kritik.' },
    { ikon: '💻', baslik: 'SaaS & Teknoloji', detay: 'Ürün review linkleri, karşılaştırma sayfaları, teknoloji medyası outreach ve kurumsal blog guest post kampanyaları.' },
    { ikon: '⚖️', baslik: 'Finans, Hukuk, Sağlık (YMYL)', detay: 'Google\'ın en yüksek E-E-A-T standardını uyguladığı sektörlerde otoriter kaynaklardan editoryal linkler hayati önem taşır.' },
    { ikon: '🏪', baslik: 'KOBİ\'ler & Yerel İşletmeler', detay: 'Yerel medya outreach, sektörel dernek üyelikleri, NAP citation inşası ve bölgesel blog network linkler.' },
  ],
  en: [
    { ikon: '🛍️', baslik: 'E-Commerce & Brands', detay: 'Product category editorial links, brand PR campaigns and influencer-sourced links. Critical for product page rankings in highly competitive keywords.' },
    { ikon: '💻', baslik: 'SaaS & Technology', detay: 'Product review links, comparison pages, tech media outreach and corporate blog guest post campaigns.' },
    { ikon: '⚖️', baslik: 'Finance, Legal, Health (YMYL)', detay: 'Editorial links from authoritative sources are vital in sectors where Google applies its highest E-E-A-T standards.' },
    { ikon: '🏪', baslik: 'SMBs & Local Businesses', detay: 'Local media outreach, industry association memberships, NAP citation building and regional blog network links.' },
  ],
}

const FAQS = {
  tr: [
    { s: 'Backlink satın almak güvenli midir?', c: 'Hayır. Google\'ın link satın alma politikasına aykırı olan bu uygulama, manuel ceza veya algoritmik değer düşürme riskiyle birlikte gelir. Etik ve sürdürülebilir tek yol; editöryal, kazanılmış backlink inşasıdır.' },
    { s: 'Kaç backlink gereklidir?', c: 'Sayı değil kalite önemlidir. Tek bir otoriter kaynaktan (DA 80+) gelen editoryal link, 100 düşük kaliteli linkten daha değerlidir. Hedef, sektörünüzdeki en güçlü rakibin profiliyle rekabet edebilecek bir link profili inşa etmektir.' },
    { s: 'Dijital PR ile backlink aynı şey midir?', c: 'Hayır, ancak birbiriyle örtüşür. Dijital PR; marka bilinirliği, medya görünürlüğü ve itibar yönetimini kapsarken backlink bunun yan ürünüdür. En etkili strateji, ikisini birlikte yürütmektir.' },
    { s: 'Backlink çalışmasını kendiniz yapabilir misiniz?', c: 'Teknik olarak evet, ancak etkili outreach beceri, zaman ve sektör ilişkileri gerektirir. Başarılı bir outreach kampanyasında dönüşüm oranı genellikle %5-15\'tir; bu yoğun ve sürekli bir çaba anlamına gelir.' },
    { s: 'Backlink\'lerin etkisi ne zaman görülür?', c: 'Linkler Google tarafından genellikle 1-4 haftada indexlenir. Sıralama etkisi 4-12 hafta içinde başlar; backlink profilinin güçlenmesiyle birlikte etki zaman içinde birikerek artar.' },
  ],
  en: [
    { s: 'Is it safe to buy backlinks?', c: 'No. This practice violates Google\'s link buying policy and carries the risk of manual penalties or algorithmic devaluation. The only ethical and sustainable path is editorial, earned link building.' },
    { s: 'How many backlinks are needed?', c: 'Quality matters more than quantity. A single editorial link from an authoritative source (DA 80+) is more valuable than 100 low-quality links. The goal is to build a link profile that can compete with the strongest competitor in your industry.' },
    { s: 'Is digital PR the same as backlinks?', c: 'No, but they overlap. Digital PR encompasses brand awareness, media visibility and reputation management, with backlinks as a byproduct. The most effective strategy is running both together.' },
    { s: 'Can you do link building yourself?', c: 'Technically yes, but effective outreach requires skill, time and industry relationships. The conversion rate in a successful outreach campaign is typically 5-15%, meaning it requires intense and continuous effort.' },
    { s: 'When do backlinks show results?', c: 'Links are typically indexed by Google within 1-4 weeks. Ranking impact starts within 4-12 weeks; as the backlink profile strengthens, the effect grows cumulatively over time.' },
  ],
}

const ISTATISTIKLER = [
  { rakam: '#3', tr: 'Backlink, Google\'ın en önemli sıralama faktörlerinden', en: 'Backlinks, one of Google\'s top ranking factors' },
  { rakam: '%91', tr: 'İnternet sayfalarının hiç backlink almadığı gerçeği (Ahrefs)', en: 'Web pages that have no backlinks at all (Ahrefs)' },
  { rakam: '3.8x', tr: 'Güçlü backlink profilinin getirdiği sıralama artış katsayısı', en: 'Ranking multiplier from a strong backlink profile' },
  { rakam: '%65', tr: 'Üst sıraların backlink sayısıyla ilişki oranı (SEMrush)', en: 'Correlation of top rankings with backlink count (SEMrush)' },
]

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktifFaq, setAktifFaq] = useState(null)
  const [aktifSurec, setAktifSurec] = useState(0)

  const hizmetler = isEn ? HIZMETLER.en : HIZMETLER.tr
  const surec = isEn ? SUREC_ADIMLARI.en : SUREC_ADIMLARI.tr
  const faqlar = isEn ? FAQS.en : FAQS.tr
  const sektorler = isEn ? SEKTORLER.en : SEKTORLER.tr
  const linkTurleri = isEn ? LINK_TURLERI.en : LINK_TURLERI.tr

  const t = isEn ? {
    badge: 'BACKLINK & DIGITAL PR',
    h1a: 'Backlink & Digital PR Services:',
    h1b: 'Grow Your Authority Organically',
    h1alt: 'Rise to the Top of Google with Backlinks & Digital PR',
    desc: 'A site with great content but poor authority will never beat a competitor with a strong backlink profile. I build high-quality, editorial backlinks through digital PR strategies that drive both rankings and brand credibility.',
    btn1: 'Get a Free Link Audit →',
    btn2: 'View Results',
    what_h2: 'What is a Backlink and Why Does It Matter?',
    what_p: 'A backlink is a link from another website pointing to yours. Search engines treat these as "votes of confidence"; the more high-quality votes your site receives, the more authority it carries in rankings. Backlinks have been a top-3 ranking factor for over a decade.',
    how_h3: 'How Search Engines Evaluate Backlinks',
    how_p: 'Not all backlinks are equal. Google evaluates each link on multiple dimensions: the authority of the linking domain, the relevance of the linking page to your content, the placement of the link (body text vs footer), the anchor text used, and whether the link is dofollow or nofollow.',
    kalite_h3: 'Quality vs. Spam Backlinks',
    da_h3: 'Domain Authority & Backlinks',
    da_p: 'Domain Authority (DA) is a score from 1-100 that predicts ranking strength. Sites with higher DA consistently outrank lower DA sites for competitive keywords. Building your DA requires sustained, high-quality link acquisition. There are no shortcuts.',
    pr_h2: 'What is Digital PR? How Does It Connect to SEO?',
    pr_p: 'Digital PR is the practice of earning media coverage and editorial backlinks through newsworthy content, expert positioning and journalist relationships. Unlike traditional PR (which focuses on brand image), Digital PR directly improves search rankings through earned links.',
    pr_farklar_h3: 'Traditional PR vs. Digital PR',
    pr_neden_h3: 'Why Digital PR Links Are More Valuable',
    pr_neden_p: 'Links earned through digital PR come from editorial decisions: a journalist or editor chose to cite you as a source. These editorial links carry the highest trust signals to Google. They\'re also nearly impossible to replicate through paid schemes.',
    pr_marka_h3: 'Brand Awareness + Backlinks: Two Wins at Once',
    pr_marka_p: 'Every successful media placement does double duty: it earns a backlink that improves rankings AND it puts your brand in front of the outlet\'s audience. A single placement in a major industry publication can drive weeks of referred traffic alongside the long-term SEO benefit.',
    hizmetler_h2: 'Our Backlink & Digital PR Services',
    surec_h2: 'How Our Digital PR Process Works',
    sektor_h2: 'Which Industries Benefit?',
    zaman_h2: 'When Will You See Results?',
    zaman_p: 'Backlink campaigns compound over time. Here\'s a realistic timeline:',
    zaman_sure: [
      { sure: '1-4 weeks', aciklama: 'New backlinks get crawled and indexed by Google' },
      { sure: '4-12 weeks', aciklama: 'Initial ranking movements begin as PageRank flows' },
      { sure: '3-6 months', aciklama: 'Meaningful DA growth and competitive keyword improvements' },
      { sure: '6-12 months', aciklama: 'Compounding authority. Each new link multiplies the impact of existing links' },
    ],
    olcum_h3: 'How We Measure Campaign Performance',
    olcum_liste: [
      'Earned links (count, DA, relevance score)',
      'Domain Rating / Authority trend over time',
      'Organic keyword ranking changes for target terms',
      'Organic traffic growth attributable to link gains',
      'Brand mention volume and media coverage',
    ],
    faq_h2: 'Frequently Asked Questions',
    cta_h2: 'Review Our Backlink & Digital PR Packages',
    cta_desc: 'Every project starts with a free audit. I\'ll analyze your current link profile, identify gaps and show you exactly what\'s needed to outrank your competitors.',
    cta_btn: 'Start Free Link Audit →',
    cta_btn2: 'View Pricing',
    breadcrumb: ['Home', 'Services', 'Backlink & Digital PR'],
    pr_farklar: [
      ['Focus', 'Brand image, press releases', 'Search rankings + brand coverage'],
      ['Success metric', 'Media mentions, impressions', 'Earned backlinks + traffic'],
      ['Output', 'Brand awareness', 'DA growth, ranking improvement'],
      ['Longevity', 'Short-term campaign', 'Permanent link equity'],
    ],
    pr_fark_cols: ['Dimension', 'Traditional PR', 'Digital PR'],
  } : {
    badge: 'BACKLİNK & DİJİTAL PR',
    h1a: 'Backlink & Dijital PR Hizmetleri:',
    h1b: 'Otoritenizi Organik Olarak Büyütün',
    h1alt: 'Backlink ve Dijital PR ile Google\'da Üst Sıralara Çıkın',
    desc: 'Harika içeriğe sahip ama otoritesi düşük bir site, güçlü backlink profiline sahip rakibini hiçbir zaman geçemez. Dijital PR stratejileriyle hem sıralamaları hem marka güvenilirliğini artıran yüksek kaliteli, editoryal backlinkler inşa ediyorum.',
    btn1: 'Ücretsiz Link Analizi Al →',
    btn2: 'Sonuçları Gör',
    what_h2: 'Backlink Nedir ve Neden Bu Kadar Önemlidir?',
    what_p: 'Backlink, başka bir web sitesinin sizin sitenize verdiği bağlantıdır. Arama motorları bu bağlantıları "güven oyu" olarak değerlendirir; siteniz ne kadar kaliteli oy alırsa, sıralamada o kadar büyük güç taşır. Backlinkler, on yılı aşkın süredir en önemli üç sıralama faktöründen biri olmaya devam etmektedir.',
    how_h3: 'Arama Motorları Backlinkleri Nasıl Değerlendirir?',
    how_p: 'Her backlink eşit değer taşımaz. Google her linki birden fazla boyutta değerlendirir: linki veren domainin otoritesi, link veren sayfanın içeriğinizle alakası, linkin sayfadaki konumu (metin içi veya footer), kullanılan anchor text ve linkin dofollow/nofollow durumu.',
    kalite_h3: 'Kaliteli Backlink ile Spam Backlink Arasındaki Fark',
    da_h3: 'Domain Authority (DA) ve Backlink İlişkisi',
    da_p: 'Domain Authority (DA), sıralama gücünü tahmin eden 1-100 arası bir skorudur. Daha yüksek DA\'ya sahip siteler, rekabetçi anahtar kelimelerde sürekli olarak düşük DA\'lı sitelerin önünde sıralanır. DA\'nızı inşa etmek, sürdürülebilir ve yüksek kaliteli link kazanımı gerektirir. Kısa yol yoktur.',
    pr_h2: 'Dijital PR Nedir? SEO ile Bağlantısı Nasıl Kurulur?',
    pr_p: 'Dijital PR, haber değeri taşıyan içerikler, uzman konumlandırması ve gazeteci ilişkileri aracılığıyla medya kapsamı ve editoryal backlinkler kazanma pratiğidir. Geleneksel PR\'ın aksine (marka imajına odaklanır), Dijital PR kazanılan linkler aracılığıyla arama sıralamalarını doğrudan iyileştirir.',
    pr_farklar_h3: 'Geleneksel PR ile Dijital PR Arasındaki Farklar',
    pr_neden_h3: 'Dijital PR ile Kazanılan Linkler Neden Daha Değerlidir?',
    pr_neden_p: 'Dijital PR aracılığıyla kazanılan linkler editoryal kararlardan gelir: bir gazeteci veya editör sizi kaynak olarak göstermeyi tercih etmiştir. Bu editoryal linkler, Google\'a en yüksek güven sinyalini gönderir. Aynı zamanda ücretli yöntemlerle kopyalanması neredeyse imkânsızdır.',
    pr_marka_h3: 'Marka Bilinirliği & Backlink: İki Kazanım Birden',
    pr_marka_p: 'Başarılı her medya yayını çift işlev görür: Sıralamaları iyileştiren bir backlink kazandırır VE markanızı yayının kitlesiyle buluşturur. Büyük bir sektör yayınında tek bir yayın, uzun vadeli SEO faydası yanında haftalarca referral trafik sağlayabilir.',
    hizmetler_h2: 'Backlink & Dijital PR Hizmetlerimiz',
    surec_h2: 'Dijital PR Sürecimiz Nasıl İşler?',
    sektor_h2: 'Hangi Sektörler Bu Hizmetten Yararlanır?',
    zaman_h2: 'Backlink Çalışmalarından Ne Zaman Sonuç Alırsınız?',
    zaman_p: 'Backlink kampanyaları zamanla birikimli etki yaratır. Gerçekçi zaman çizelgesi:',
    zaman_sure: [
      { sure: '1-4 hafta', aciklama: 'Yeni backlinkler Google tarafından taranır ve indexlenir' },
      { sure: '4-12 hafta', aciklama: 'PageRank akışıyla birlikte ilk sıralama hareketleri başlar' },
      { sure: '3-6 ay', aciklama: 'Anlamlı DA büyümesi ve rekabetçi anahtar kelimelerde iyileşme' },
      { sure: '6-12 ay', aciklama: 'Birikmeli otorite. Her yeni link, mevcut linklerin etkisini çarpar' },
    ],
    olcum_h3: 'Kampanya Performansı Nasıl Ölçülür?',
    olcum_liste: [
      'Kazanılan linkler (adet, DA, alaka skoru)',
      'Domain Rating / Authority zaman içindeki trendi',
      'Hedef anahtar kelimelerde organik sıralama değişimleri',
      'Link kazanımlarına atfedilen organik trafik artışı',
      'Marka mention hacmi ve medya kapsamı',
    ],
    faq_h2: 'Sıkça Sorulan Sorular',
    cta_h2: 'Backlink & Dijital PR Paketlerimizi İnceleyin',
    cta_desc: 'Her proje ücretsiz bir analizle başlar. Mevcut link profilinizi değerlendirip boşlukları tespit edeceğim ve rakiplerinizi geçmek için tam olarak ne gerektiğini göstereceğim.',
    cta_btn: 'Ücretsiz Link Analizi Başlat →',
    cta_btn2: 'Fiyatlandırmaya Bak',
    breadcrumb: ['Ana Sayfa', 'Hizmetler', 'Backlink & Dijital PR'],
    pr_farklar: [
      ['Odak', 'Marka imajı, basın bülteni', 'Arama sıralaması + marka kapsamı'],
      ['Başarı metriği', 'Medya bahisleri, gösterimler', 'Kazanılan backlink + trafik'],
      ['Çıktı', 'Marka bilinirliği', 'DA büyümesi, sıralama iyileşmesi'],
      ['Kalıcılık', 'Kısa vadeli kampanya', 'Kalıcı link equity'],
    ],
    pr_fark_cols: ['Boyut', 'Geleneksel PR', 'Dijital PR'],
  }

  return (
    <>
      <Head>
        <title>{isEn ? 'Backlink & Digital PR Services | Fatih Emin' : 'Backlink ve Dijital PR Hizmetleri | Fatih Emin'}</title>
        <meta name="description" content={isEn ? 'Editorial backlink building and digital PR to strengthen your domain authority, boost organic visibility and earn lasting positions on Google.' : 'Editoryal backlink inşası ve dijital PR ile domain otoritenizi güçlendirin. Organik görünürlüğünüzü artırıp Google\'da kalıcı sıralama kazanın.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/backlink-digital-pr' : 'https://fatihemincakiroglu.com/backlink'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"Service","name":isEn?"Backlink & Digital PR":"Backlink & Dijital PR","provider":{"@id":"https://fatihemincakiroglu.com/#person"},"description":isEn?"Editorial link building and digital PR for organic authority growth.":"Organik otorite büyümesi için editoryal link inşası ve dijital PR."}) }} />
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
        <section className={__si.sGSYBgx} style={{ position: 'relative' }}>
          <div className={__si.sUaRNBP} style={{ position: 'absolute' }} />
          <div className={__si.sGP8Nxh} style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 360px' }}>
            <div>
              <div className={__si.sYI7QLv}>
                {t.badge}
              </div>
              <h1 className={__si.s7cizmQ}>
                <span className={__si.sTXsyT9}>{t.h1a}</span>{' '}
                <span className={__si.sVZuQ3z}>{t.h1b}</span>
              </h1>
              <p className={__si.sl29gby}>{t.h1alt}</p>
              <p className={__si.s23vkxi}>{t.desc}</p>
              <div className={__si.sRpnaax}>
                <Link className={__si.sGZARxj} href={isEn ? '/en/contact' : '/iletisim'}>{t.btn1}</Link>
                <Link className={__si.slp5OWJ} href={isEn ? '/en/case-studies' : '/vakalar'}>{t.btn2}</Link>
              </div>
            </div>
            <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {ISTATISTIKLER.map((s, i) => (
                <div className={__si.s8cEh2U} key={i}>
                  <div className={__si.sVqAhwe} style={{ color: i % 2 === 0 ? '#4ade80' : 'var(--orange)' }}>{s.rakam}</div>
                  <div className={__si.sSJNNH1}>{isEn ? s.en : s.tr}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── BACKLINK NEDİR ─── */}
        <section className={__si.sswmZxx}>
          <div className={__si.swj1Pn6}>
            <div className={__si.seOZhbr} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <div className={__si.sX7QzrI}>
                  <div className={__si.sARuLxF} />
                  <span className={__si.suoKjFY}>BACKLINK</span>
                </div>
                <h2 className={__si.sWDDxY3}>{t.what_h2}</h2>
                <p className={__si.sfAimxH}>{t.what_p}</p>

                <h3 className={__si.sKawvQ9}>
                  <span className={__si.stYD2dx} />{t.how_h3}
                </h3>
                <p className={__si.sMhSkLh}>{t.how_p}</p>

                <h3 className={__si.sKawvQ9}>
                  <span className={__si.s8orkWH} />{t.da_h3}
                </h3>
                <p className={__si.sA70LbH}>{t.da_p}</p>
              </div>

              {/* Link quality spectrum */}
              <div className={__si.sSxhXey}>
                <h3 className={__si.sebmcIh}>{t.kalite_h3}</h3>
                <div className={__si.skFQ7HG}>
                  {linkTurleri.map((l, i) => (
                    <div className={__si.sCI5Nsn} key={i} style={{ borderRadius: '10px', border: `1px solid ${l.renk}33` }}>
                      <div className={__si.sY0oovq}>
                        <div className={__si.sIGUZVP}>{l.tur}</div>
                        <div className={__si.sQBlmHg}>{l.aciklama}</div>
                      </div>
                      <div className={__si.sWRwOYt}>
                        <div className={__si.sFoBA9h} style={{ color: l.renk }}>{l.deger > 0 ? '+' : ''}{l.deger}</div>
                        <div className={__si.s4BPPve}>{isEn ? 'value' : 'değer'}</div>
                        <div className={__si.sl8tenR}>
                          <div className={__si.sxaNGxx} style={{ width: l.deger > 0 ? `${(l.deger / 10) * 100}%` : '100%', background: l.renk }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── DİJİTAL PR ─── */}
        <section className={__si.sBmDvPW}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.sMMI1x2}>{t.pr_h2}</h2>
            <p className={__si.sxSAMsp}>{t.pr_p}</p>

            <div className={__si.sl0d0E5} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {/* PR Farkları tablosu */}
              <div>
                <h3 className={__si.s5x9ax3}>{t.pr_farklar_h3}</h3>
                <div className={__si.sFk7OfU}>
                  <table className={__si.stGgHji}>
                    <thead>
                      <tr className={__si.sdwxShD}>
                        {t.pr_fark_cols.map((col, i) => (
                          <th className={__si.sqoEclN} key={i} style={{ color: i === 2 ? '#4ade80' : '#aaa' }}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {t.pr_farklar.map((satir, i) => (
                        <tr className={__si.saOtRYi} key={i}>
                          <td className={__si.sOVd6ra}>{satir[0]}</td>
                          <td className={__si.sh5dJYr}>{satir[1]}</td>
                          <td className={__si.sHpRLLh}>{satir[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* PR değeri açıklamaları */}
              <div className={__si.sidu2wp}>
                {[
                  { h3: t.pr_neden_h3, p: t.pr_neden_p },
                  { h3: t.pr_marka_h3, p: t.pr_marka_p },
                ].map((item, i) => (
                  <div className={__si.sFw0FHH} key={i}>
                    <h3 className={__si.s4tHu4x}>
                      <span className={__si.sSfFElB} />{item.h3}
                    </h3>
                    <p className={__si.sK8t04X}>{item.p}</p>
                  </div>
                ))}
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
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(22,163,74,0.1)'; e.currentTarget.style.borderColor = 'rgba(22,163,74,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#faf9f7'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#ede8e0'; e.currentTarget.style.transform = 'none' }}>
                  {h.badge && (
                    <span className={__si.si6E4ex} style={{ position: 'absolute', top: '16px' }}>{h.badge}</span>
                  )}
                  <div className={__si.sc54qjx}>{h.ikon}</div>
                  <h3 className={__si.stBqJnO}>{h.baslik}</h3>
                  <p className={__si.sAtTliM}>{h.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SÜREÇ ─── */}
        <section className={__si.sDVqmMu}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.sFrC3S5}>{t.surec_h2}</h2>
            <div className={__si.sCh6xWi}>
              {surec.map((s, i) => (
                <button className={__si.sNAQIAB} key={i} onClick={() => setAktifSurec(i)} style={{ background: aktifSurec === i ? '#15803d' : 'rgba(255,255,255,0.06)', color: aktifSurec === i ? '#fff' : '#9ca3af' }}>
                  {s.no} {s.baslik}
                </button>
              ))}
            </div>
            <div className={__si.sVojuH9}>
              <div className={__si.sdeqjjM}>{surec[aktifSurec].no}</div>
              <h3 className={__si.s80hYaG}>{surec[aktifSurec].baslik}</h3>
              <p className={__si.sDMjjHS}>{surec[aktifSurec].aciklama}</p>
            </div>
          </div>
        </section>

        {/* ─── SEKTÖRLER ─── */}
        <section className={__si.ss46Qtk}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.sCnq6NJ}>{t.sektor_h2}</h2>
            <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {sektorler.map((s, i) => (
                <div className={__si.s1FLnx6} key={i}>
                  <div className={__si.sKdoLjd}>{s.ikon}</div>
                  <div>
                    <h3 className={__si.swzTm5w}>{s.baslik}</h3>
                    <p className={__si.sEGxTcz}>{s.detay}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── ZAMAN & ÖLÇÜM ─── */}
        <section className={__si.sBmDvPW}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.sx9B8vB}>{t.zaman_h2}</h2>
            <p className={__si.ses2NGL}>{t.zaman_p}</p>
            <div className={__si.srS6G20} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {t.zaman_sure.map((z, i) => (
                <div className={__si.s98VI3D} key={i} style={{ position: 'relative' }}>
                  <div className={__si.sgG0MxK} style={{ position: 'absolute', top: 0, opacity: (i + 1) / 4 }} />
                  <div className={__si.sD7CCBA}>{z.sure}</div>
                  <p className={__si.sxvt9PB}>{z.aciklama}</p>
                </div>
              ))}
            </div>

            <div className={__si.szx225b}>
              <h3 className={__si.seuMcm1}>{t.olcum_h3}</h3>
              <div className={__si.sHmiQOe} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                {t.olcum_liste.map((item, i) => (
                  <div className={__si.sbHxaLC} key={i}>
                    <span className={__si.s2cnWDb}>✓</span> {item}
                  </div>
                ))}
              </div>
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
                    <span className={__si.s5FySUh} style={{ transform: aktifFaq === i ? 'rotate(45deg)' : 'none' }}>+</span>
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
        <IlgiliRehberler sluglar={['backlink-dijital-pr', 'geo-uygulama', 'seo-raporlama']} isEn={isEn} stil={{ padding: '56px 16px 24px' }} />
        {/* ─── CTA ─── */}
        <section className={__si.s6ZuoB5} style={{ position: 'relative' }}>
          <div className={__si.srkUFgY} style={{ position: 'absolute' }} />
          <div className={__si.sBAGvQY} style={{ position: 'relative' }}>
            <div className={__si.supj00m}>🔗</div>
            <h2 className={__si.s2cCPeK}>{t.cta_h2}</h2>
            <p className={__si.sl8IOSj}>{t.cta_desc}</p>
            <div className={__si.svlngFU}>
              <Link className={__si.sk9j5Gx} href={isEn ? '/en/contact' : '/iletisim'}>{t.cta_btn}</Link>
              <Link className={__si.sGhTw55} href={isEn ? '/en/pricing' : '/fiyatlandirma'}>{t.cta_btn2}</Link>
            </div>
            <p className={__si.sbdZegz}>
              {isEn ? '✓ Free audit · ✓ No commitment · ✓ Custom link strategy' : '✓ Ücretsiz analiz · ✓ Yükümlülük yok · ✓ Özel link stratejisi'}
            </p>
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
