// ─────────────────────────────────────────────────────────────
// İngilizce sayfa adresleri (Aralık 2026)
//
// Blog yazıları ve rehberler TR'de /<tr-slug>, EN'de /en/<en-slug> adresinde yayında.
// Sayfa dosyaları ve içerik anahtarları TR slug ile kalır; bu tablo yalnızca EN adresini
// belirler. Eski EN adresleri (/en/<tr-slug>, /en/blog/<tr-slug>, /en/guides/<tr-slug>)
// next.config.mjs içinde 301 ile yeni adrese gider.
//
// Burada olmayan bir slug EN'de TR slug ile yayınlanır (zaten İngilizce olanlar).
// Yeni bir yazı eklerken İngilizce karşılığını buraya da yazın.
// ─────────────────────────────────────────────────────────────

export const EN_SLUG = {
  // Ajans listeleri ve seçim rehberleri
  'seo-ajansi-nasil-secilir': 'how-to-choose-an-seo-agency',
  'turkiye-en-iyi-15-seo-ajansi-2026': 'best-15-seo-agencies-in-turkey-2026',
  'turkiye-en-iyi-10-seo-ajansi-2026': 'best-10-seo-agencies-in-turkey-2026',
  'turkiye-en-iyi-15-sosyal-medya-ajansi-2026': 'best-15-social-media-agencies-in-turkey-2026',
  'turkiye-en-iyi-10-sosyal-medya-ajansi-2026': 'best-10-social-media-agencies-in-turkey-2026',
  'turkiye-en-iyi-15-dijital-pazarlama-ajansi-2026': 'best-15-digital-marketing-agencies-in-turkey-2026',
  'turkiye-en-iyi-10-dijital-pazarlama-ajansi-2026': 'best-10-digital-marketing-agencies-in-turkey-2026',
  'sosyal-medya-ajansi-nasil-secilir': 'how-to-choose-a-social-media-agency',
  'dijital-pazarlama-ajansi-nasil-secilir': 'how-to-choose-a-digital-marketing-agency',
  'turkiye-en-iyi-15-geo-ajansi-2026': 'best-15-geo-agencies-in-turkey-2026',
  'turkiye-en-iyi-10-geo-ajansi-2026': 'best-10-geo-agencies-in-turkey-2026',
  'geo-ajansi-nasil-secilir': 'how-to-choose-a-geo-agency',
  'seo-ajansi-fiyatlari': 'seo-agency-pricing-in-turkey',
  'turkiye-en-iyi-10-e-ticaret-ajansi-2026': 'best-10-ecommerce-agencies-in-turkey-2026',
  'turkiye-en-iyi-10-google-ads-ajansi-2026': 'best-10-google-ads-agencies-in-turkey-2026',
  'turkiye-en-iyi-10-web-tasarim-ajansi-2026': 'best-10-web-design-agencies-in-turkey-2026',

  // Blog yazıları
  'chatgpt-marka-gorunurlugu': 'brand-visibility-in-chatgpt',
  'llms-txt-rehberi': 'what-is-llms-txt',
  'seo-uzmani-mi-seo-ajansi-mi': 'seo-consultant-or-seo-agency',
  'tarandi-dizine-eklenmemis': 'crawled-currently-not-indexed',
  'cekirdek-guncelleme-trafik-dususu': 'traffic-drop-after-core-update',
  'programatik-seo': 'programmatic-seo',
  'e-ticaret-altyapisi-seo-karsilastirma': 'ecommerce-platforms-seo-comparison',
  'trendyol-magazasi-mi-kendi-site-mi': 'trendyol-store-or-own-website',
  'avukatlar-icin-seo': 'seo-for-lawyers',
  'dis-klinikleri-yerel-seo': 'local-seo-for-dental-clinics',
  'google-ai-mode-turkiye': 'google-ai-mode-in-turkey',
  'perplexity-kaynak-gosterilme': 'getting-cited-in-perplexity',
  'marka-bahsi-brand-mention': 'what-is-a-brand-mention',
  'yoast-mu-rank-math-mi': 'yoast-or-rank-math',
  'yapay-zeka-icerik-google-politikasi': 'google-ai-generated-content-policy',
  'ga4-yapay-zeka-trafigi': 'ai-traffic-in-ga4',
  'seo-mu-google-ads-mi': 'seo-or-google-ads',
  'google-yorumlarina-cevap': 'how-to-respond-to-google-reviews',
  '301-302-yonlendirme': '301-vs-302-redirects',
  'chatgpt-ile-seo': 'seo-with-chatgpt',
  'crawl-butcesi': 'what-is-crawl-budget',
  'cro-ve-seo': 'cro-and-seo',
  'e-ticaret-urun-aciklamasi': 'writing-product-descriptions',
  'eeat-icin-icerik': 'what-is-eeat',
  'featured-snippet-serp-ozellikleri': 'featured-snippets-and-serp-features',
  'ga4-seo-takibi': 'ga4-reports-for-seo',
  'google-ads-butce-optimizasyonu': 'google-ads-budget-optimization',
  'google-ai-overview-optimizasyonu': 'google-ai-overviews-optimization',
  'hepsiburada-urun-sayfasi': 'hepsiburada-product-page-optimization',
  'hreflang-uluslararasi-seo': 'hreflang-and-international-seo',
  'ic-linkleme': 'internal-linking-strategy',
  'meta-ads-ve-seo': 'meta-ads-and-seo',
  'mobil-seo': 'mobile-seo',
  'rakip-analizi-seo': 'seo-competitor-analysis',
  'robots-txt': 'robots-txt-configuration',
  'search-console-rehberi': 'google-search-console-guide',
  'seo-audit-araclari': 'seo-audit-tools',
  'seo-roi-olcumu': 'how-to-measure-seo-roi',
  'seo-strateji-plani': '12-month-seo-strategy-plan',
  'seo-trendleri-2026': 'seo-trends-2026',
  'sesli-arama-seo': 'voice-search-seo',
  'toksik-backlink-disavow': 'toxic-backlinks-and-disavow',
  'trendyol-urun-sirasi': 'trendyol-product-ranking',
  'url-yapisi-seo': 'seo-friendly-url-structure',
  'zero-click-arama': 'zero-click-search',
  'arama-niyeti-nedir': 'what-is-search-intent',
  'backlink-nedir': 'what-is-a-backlink',
  'canonical-etiket-nedir': 'what-is-a-canonical-tag',
  'domain-authority-nedir': 'what-is-domain-authority',
  'egitim-kurumu-seo': 'seo-for-schools',
  'emlak-seo': 'real-estate-seo',
  'guzellik-merkezi-seo': 'seo-for-beauty-salons',
  'knowledge-graph-nedir': 'what-is-the-knowledge-graph',
  'mimarlik-ofisi-seo': 'seo-for-architecture-firms',
  'muhasebe-burosu-seo': 'seo-for-accounting-firms',
  'oto-galeri-seo': 'seo-for-car-dealerships',
  'rag-nedir': 'what-is-rag',
  'restoran-kafe-seo': 'local-seo-for-restaurants',
  'saas-b2b-seo': 'saas-b2b-seo-tactics',
  'schema-markup-nedir': 'what-is-schema-markup',
  'xml-site-haritasi-nedir': 'what-is-an-xml-sitemap',
  'chatgpt-seo-promptlari': 'best-chatgpt-prompts-for-seo',
  'en-iyi-anahtar-kelime-araclari': 'best-keyword-research-tools',
  'en-iyi-backlink-analiz-araclari': 'best-backlink-analysis-tools',
  'en-iyi-siralama-takip-araclari': 'best-rank-tracking-tools',
  'en-iyi-ucretsiz-seo-araclari': 'best-free-seo-tools',
  'en-iyi-wordpress-seo-eklentileri': 'best-wordpress-seo-plugins',
  'en-iyi-yapay-zeka-seo-araclari': 'best-ai-seo-tools',
  'google-siralama-faktorleri': 'google-ranking-factors',
  'gorsel-seo': 'image-seo',
  'kucuk-isletme-yerel-seo': 'local-seo-for-small-businesses',
  'meta-baslik-aciklama-kurallari': 'meta-title-and-description-rules',
  'organik-trafigi-artirma-yollari': 'ways-to-increase-organic-traffic',
  'seo-uyumlu-blog-yazisi': 'writing-seo-friendly-blog-posts',
  'teknik-seo-hatalari': 'common-technical-seo-mistakes',
  'wordpress-site-hizi': 'speed-up-wordpress',
  'yeni-site-seo-kontrol-listesi': 'new-website-seo-checklist',

  // Rehberler (EN hizmet sayfalarıyla çakışmasın diye -guide ekli)
  'teknik-seo': 'technical-seo-guide',
  'icerik-stratejisi': 'content-strategy-guide',
  'yerel-seo': 'local-seo-guide',
  'geo-uygulama': 'geo-implementation-guide',
  'site-tasima-seo': 'site-migration-seo-guide',
  'e-ticaret-seo': 'ecommerce-seo-guide',
  'backlink-dijital-pr': 'backlink-digital-pr-guide',
  'anahtar-kelime-arastirmasi': 'keyword-research-guide',
  'schema-yapisal-veri': 'schema-structured-data-guide',
  'seo-raporlama': 'seo-reporting-guide',
  'saglik-seo': 'healthcare-seo-guide',
}

const TR_SLUG = Object.fromEntries(Object.entries(EN_SLUG).map(([tr, en]) => [en, tr]))

/** TR slug → EN adreste kullanılan slug */
export const enSlug = (tr) => EN_SLUG[tr] || tr
/** EN adresteki slug → içeriğin TR slug'ı (anahtar) */
export const trSlug = (en) => TR_SLUG[en] || en
/** İçerik için EN yolu: /en/<en-slug> */
export const enYol = (tr) => `/en/${enSlug(tr)}`

/**
 * EN metinlerdeki eski iç bağlantıları yeni adrese çevirir: /en/<tr-slug>(#...) → /en/<en-slug>(#...)
 * Diğer adresleri olduğu gibi bırakır.
 */
export function enHref(href) {
  if (typeof href !== 'string') return href
  const m = href.match(/^(\/en\/(?:blog\/|guides\/)?)([a-z0-9-]+)([?#].*)?$/)
  if (!m || !EN_SLUG[m[2]]) return href
  return `/en/${EN_SLUG[m[2]]}${m[3] || ''}`
}
