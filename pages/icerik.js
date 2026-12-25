import __si from '../styles/si/pages/icerik.module.css'
import Link from 'next/link';
import IlgiliRehberler from '../components/IlgiliRehberler';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';

const HIZMETLER = {
  tr: [
    { ikon: '🗺️', baslik: 'İçerik Stratejisi & Planlama', aciklama: 'Topical authority inşa eden, arama niyetiyle örtüşen ve dönüşüm getiren içerik mimarisi. Pillar-cluster modeli, anahtar kelime haritası ve editorial takvim.' },
    { ikon: '✍️', baslik: 'SEO Uyumlu İçerik Üretimi', aciklama: 'E-E-A-T standartlarını karşılayan, uzun formlu pillar içerikler. Her bölüm doğrudan soruya yanıt verir, AI Overview kaynak seçimi için optimize edilir.' },
    { ikon: '🔄', baslik: 'İçerik Güncelleme & Revizyon', aciklama: 'Trafik kaybeden eski içeriklerin yeniden canlandırılması. İstatistik güncellemesi, yeni sorular eklenmesi ve derinliğin artırılması.' },
    { ikon: '📊', baslik: 'İçerik Denetimi (Content Audit)', aciklama: 'Mevcut içeriklerin sıralama, trafik ve dönüşüm potansiyeli açısından analizi. Konsolide edilecek, güncellenecek ve kaldırılacak sayfaların tespiti.' },
    { ikon: '🤖', baslik: 'GEO Odaklı İçerik', aciklama: 'AI sistemlerinde kaynak seçilmek için özet çıkarılabilir, yapılandırılmış ve FAQPage schema ile işaretlenmiş içerik üretimi.' },
    { ikon: '📋', baslik: 'İçerik Brief & Şablonlar', aciklama: 'Yazarlara yön veren detaylı içerik brief\'leri. Hedef kelime, niyet analizi, rakip inceleme ve başlık yapısı dahil kapsamlı şablonlar.' },
  ],
  en: [
    { ikon: '🗺️', baslik: 'Content Strategy & Planning', aciklama: 'Content architecture that builds topical authority, aligns with search intent and drives conversions. Pillar-cluster model, keyword map and editorial calendar.' },
    { ikon: '✍️', baslik: 'SEO-Optimized Content Production', aciklama: 'Long-form pillar content meeting E-E-A-T standards. Every section directly answers the query, optimized for AI Overview source selection.' },
    { ikon: '🔄', baslik: 'Content Update & Refresh', aciklama: 'Reviving old content that is losing traffic. Statistics updates, adding new questions and increasing depth.' },
    { ikon: '📊', baslik: 'Content Audit', aciklama: 'Analysis of existing content for ranking, traffic and conversion potential. Identifying pages to consolidate, update and remove.' },
    { ikon: '🤖', baslik: 'GEO-Focused Content', aciklama: 'Summarizable, structured content marked with FAQPage schema to be selected as a source in AI systems.' },
    { ikon: '📋', baslik: 'Content Briefs & Templates', aciklama: 'Detailed content briefs to guide writers. Comprehensive templates including target keyword, intent analysis, competitor review and heading structure.' },
  ],
}

const SUREC = {
  tr: [
    { no: '01', baslik: 'Araştırma & Analiz', detay: 'Anahtar kelime araştırması, rakip içerik analizi, arama niyeti haritalama ve boşluk tespiti.' },
    { no: '02', baslik: 'Strateji & Mimari', detay: 'Pillar-cluster yapısı, içerik takvimi, önceliklendirme ve KPI belirleme.' },
    { no: '03', baslik: 'Üretim & Optimizasyon', detay: 'E-E-A-T odaklı içerik yazımı, schema markup, görsel optimizasyonu ve iç linkleme.' },
    { no: '04', baslik: 'Ölçüm & İterasyon', detay: 'Sıralama takibi, trafik analizi, dönüşüm izleme ve periyodik güncelleme döngüsü.' },
  ],
  en: [
    { no: '01', baslik: 'Research & Analysis', detay: 'Keyword research, competitor content analysis, search intent mapping and gap detection.' },
    { no: '02', baslik: 'Strategy & Architecture', detay: 'Pillar-cluster structure, content calendar, prioritization and KPI setting.' },
    { no: '03', baslik: 'Production & Optimization', detay: 'E-E-A-T-focused content writing, schema markup, image optimization and internal linking.' },
    { no: '04', baslik: 'Measurement & Iteration', detay: 'Ranking tracking, traffic analysis, conversion monitoring and periodic update cycle.' },
  ],
}

const FAQS = {
  tr: [
    { s: 'İçerik stratejisi ne kadar sürede sonuç verir?', c: 'İlk içerikler yayınlandıktan 4-8 hafta sonra indexleme başlar. Anlamlı sıralama artışları genellikle 3-4. ayda görülür. Topical authority inşası 6-12 ay perspektifinde değerlendirilmelidir.' },
    { s: 'Kaç içerik üretilmesi gerekiyor?', c: 'Sektöre ve rekabete göre değişir. Orta ölçekli bir site için başlangıç olarak 1 pillar + 6-8 cluster sayfa etkili bir çekirdek oluşturur. Sonra aylık 4-8 içerik ile ölçeklenir.' },
    { s: 'Yapay zekâ ile içerik üretimi kullanıyor musunuz?', c: 'AI araçları taslak ve araştırmada kullanılabilir; ancak her içerik uzman editöryel denetimden geçer, özgün veri ve E-E-A-T sinyalleriyle zenginleştirilir. Ham AI çıktısı asla son ürün olarak kullanılmaz.' },
    { s: 'Mevcut içeriklerimi mi güncelleyin, yeni mi yazayım?', c: 'Her iki strateji de değerlidir. İlk adım bir içerik denetimidir: hangi mevcut sayfaların güncellenmeye değer olduğunu belirledikten sonra yeni içerik planına geçilir.' },
  ],
  en: [
    { s: 'How long does content strategy take to show results?', c: 'Indexing begins 4-8 weeks after the first content is published. Meaningful ranking improvements are typically seen at months 3-4. Topical authority building should be evaluated on a 6-12 month horizon.' },
    { s: 'How much content needs to be produced?', c: 'Varies by sector and competition. For a medium-sized site, 1 pillar + 6-8 cluster pages forms an effective starting core. Then scale with 4-8 pieces monthly.' },
    { s: 'Do you use AI for content production?', c: 'AI tools can be used for drafting and research; however, every piece of content goes through expert editorial review and is enriched with original data and E-E-A-T signals. Raw AI output is never used as the final product.' },
    { s: 'Should I update existing content or write new?', c: 'Both strategies have value. The first step is a content audit: after determining which existing pages are worth updating, move to a new content plan.' },
  ],
}

const ISTATISTIKLER = [
  { rakam: '3x', tr: 'Topical authority sitenin ortalama sıralama artışı', en: 'Avg. ranking improvement for topical authority sites' },
  { rakam: '%67', tr: 'B2B müşterilerinin satın alım öncesi içerik okuma oranı', en: 'B2B buyers who read content before purchasing' },
  { rakam: '4x', tr: 'Kaliteli içeriğin sağladığı organik lead artışı', en: 'Organic lead increase from quality content' },
  { rakam: '%14', tr: 'İçerik odaklı SEO lead kapanma oranı (vs %1.7 outbound)', en: 'Content SEO lead close rate (vs 1.7% outbound)' },
]

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktifFaq, setAktifFaq] = useState(null)
  const hizmetler = isEn ? HIZMETLER.en : HIZMETLER.tr
  const surec = isEn ? SUREC.en : SUREC.tr
  const faqlar = isEn ? FAQS.en : FAQS.tr

  const t = isEn ? {
    badge: 'CONTENT STRATEGY',
    h1a: 'Content That Ranks,',
    h1b: 'Converts & Gets Cited by AI',
    subtitle: 'Data-Driven Growth Strategies in Performance Marketing',
    desc: 'Not all content ranks. Not all content converts. I build content architectures that establish topical authority, match search intent at every funnel stage, and get cited as sources in AI systems.',
    btn1: 'Get a Free Content Audit →',
    btn2: 'View Case Studies',
    what_h2: 'What is Content Strategy?',
    what_p: 'Content strategy is the systematic process of planning, producing and managing content that meets the needs of your target audience, aligns with search intent and supports your business goals. A good content strategy doesn\'t just determine "what to publish"; it determines "to whom, in what format, how frequently and with what goal."',
    pillar_h3: 'Pillar-Cluster Model',
    pillar_p: 'Pillar pages comprehensively cover a main topic. Cluster pages cover subtopics in depth. Bidirectional internal links between them optimize topical authority and PageRank distribution. This structure strengthens both user experience and semantic coherence.',
    eeat_h3: 'E-E-A-T & Content Quality',
    eeat_p: 'Google evaluates content on four dimensions: Experience, Expertise, Authoritativeness and Trustworthiness. In the AI era, E-E-A-T is even more critical, because AI systems don\'t cite content with weak credibility signals.',
    hizmetler_h2: 'Content Services',
    surec_h2: 'How the Process Works',
    faq_h2: 'FAQ',
    cta_h2: 'Get a Free Content Strategy Consultation',
    cta_desc: 'I\'ll analyze your existing content, identify growth opportunities and create a custom content roadmap.',
    cta_btn: 'Start Free Consultation →',
    breadcrumb: ['Home', 'Services', 'Content Strategy'],
  } : {
    badge: 'İÇERİK STRATEJİSİ',
    h1a: 'Sıralayan, Dönüştüren',
    h1b: 've AI\'da Kaynak Olan İçerik',
    subtitle: 'Her içerik sıralamaz. Her içerik dönüştürmez.',
    desc: 'Topical authority kuran, huninin her aşamasında arama niyetiyle örtüşen ve AI sistemlerinde kaynak seçilen içerik mimarileri oluşturuyorum.',
    btn1: 'Ücretsiz İçerik Denetimi Al →',
    btn2: 'Vaka Çalışmaları',
    what_h2: 'İçerik Stratejisi Nedir?',
    what_p: 'İçerik stratejisi, hedef kitlenizin ihtiyaçlarını karşılayan, arama niyetiyle uyumlu ve işletme hedeflerinizi destekleyen içerikleri sistematik biçimde planlama, üretme ve yönetme sürecidir. İyi bir içerik stratejisi yalnızca "ne yayınlayacağınızı" değil, "kime, hangi formatta, hangi sıklıkta ve hangi hedefle" yayınlayacağınızı da belirler.',
    pillar_h3: 'Pillar-Cluster Modeli',
    pillar_p: 'Pillar sayfalar ana konuyu kapsamlı ele alır. Cluster sayfalar alt konuları derinlemesine işler. Aralarındaki çift yönlü iç link yapısı topical authority\'yi ve PageRank dağılımını optimize eder. Bu yapı hem kullanıcı deneyimini hem semantik bütünlüğü güçlendirir.',
    eeat_h3: 'E-E-A-T & İçerik Kalitesi',
    eeat_p: 'Google içerikleri dört boyutta değerlendirir: Deneyim, Uzmanlık, Otorite ve Güvenilirlik. AI döneminde E-E-A-T daha da kritiktir, çünkü AI sistemleri güvenilirlik sinyalleri zayıf içerikleri kaynak seçmez.',
    hizmetler_h2: 'İçerik Hizmetlerimiz',
    surec_h2: 'Süreç Nasıl İşler?',
    faq_h2: 'Sıkça Sorulan Sorular',
    cta_h2: 'Ücretsiz İçerik Stratejisi Danışmanlığı',
    cta_desc: 'Mevcut içeriklerinizi analiz edip büyüme fırsatlarını tespit edeceğim ve özel içerik yol haritası oluşturacağım.',
    cta_btn: 'Ücretsiz Danışmanlık Başlat →',
    breadcrumb: ['Ana Sayfa', 'Hizmetler', 'İçerik Stratejisi'],
  }

  return (
    <>
      <Head>
        <title>{isEn ? 'Content Strategy Consulting | Fatih Emin' : 'İçerik Stratejisi Danışmanlığı | Fatih Emin'}</title>
        <meta name="description" content={isEn ? 'Data-driven content strategy built on topical authority, E-E-A-T signals and pillar-cluster models, with AI-ready content to grow organic visibility.' : 'Topical authority, E-E-A-T sinyalleri ve pillar-cluster modeliyle veriye dayalı içerik stratejisi. AI için optimize içerikle görünürlüğünüzü artırın.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/content-strategy' : 'https://fatihemincakiroglu.com/icerik'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqlar.map(f=>({ "@type":"Question","name":f.s,"acceptedAnswer":{"@type":"Answer","text":f.c} }))}) }} />
      </Head>

      <div className={__si.slfxj13}>
        {/* Breadcrumb */}
        <div className={__si.s41ibU1}>
          <div className={__si.sHkRd4e}>
            <Link className={__si.srq4xF1} href={isEn ? "/en" : "/"}>{t.breadcrumb[0]}</Link><span className={__si.swK1RP6}>›</span>
            <Link className={__si.srq4xF1} href={isEn ? '/en/services' : '/hizmetler'}>{t.breadcrumb[1]}</Link><span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumb[2]}</span>
          </div>
        </div>

        {/* Hero */}
        <section className={__si.skctVs3} style={{ position: 'relative' }}>
          <div className={__si.s9uUDgy} style={{ position: 'absolute' }} />
          <div className={__si.stHZdbl} style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 340px' }}>
            <div>
              <div className={__si.sto39bv}>{t.badge}</div>
              <h1 className={__si.sJjMKIR}>
                <span className={__si.sTXsyT9}>{t.h1a}</span>{' '}
                <span className={__si.s96c8dZ}>{t.h1b}</span>
              </h1>
              <p className={__si.s662ky7}>{t.desc}</p>
              <div className={__si.sRpnaax}>
                <Link className={__si.sBHA3a3} href={isEn ? '/en/contact' : '/iletisim'}>{t.btn1}</Link>
                <Link className={__si.sFZMyMC} href={isEn ? '/en/case-studies' : '/vakalar'}>{t.btn2}</Link>
              </div>
            </div>
            <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {ISTATISTIKLER.map((s, i) => (
                <div className={__si.slvZJzM} key={i}>
                  <div className={__si.se9I76j} style={{ color: i % 2 === 0 ? '#38bdf8' : 'var(--orange)' }}>{s.rakam}</div>
                  <div className={__si.sSJNNH1}>{isEn ? s.en : s.tr}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ne Neden */}
        <section className={__si.s5j734z}>
          <div className={__si.swj1Pn6}>
            <div className={__si.sL9xAPs} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <h2 className={__si.sQV8xGt}>{t.what_h2}</h2>
                <p className={__si.sfAimxH}>{t.what_p}</p>
                {[
                  { h3: t.pillar_h3, p: t.pillar_p, renk: '#0ea5e9' },
                  { h3: t.eeat_h3, p: t.eeat_p, renk: 'var(--orange)' },
                ].map((item, i) => (
                  <div className={__si.stdx8TH} key={i}>
                    <h3 className={__si.sR8CN2G}>
                      <span className={__si.scxbcfq} style={{ background: item.renk }} />{item.h3}
                    </h3>
                    <p className={__si.sK8t04X}>{item.p}</p>
                  </div>
                ))}
              </div>
              {/* Content funnel visual */}
              <div className={__si.sSxhXey}>
                <div className={__si.spkMdiv}>{isEn ? 'CONTENT FUNNEL' : 'İÇERİK HUNISI'}</div>
                {[
                  { label: isEn ? 'Awareness Content' : 'Farkındalık İçeriği', sub: isEn ? 'What is / How to / Why' : 'Nedir / Nasıl / Neden', w: '100%', renk: '#38bdf8', pct: isEn ? 'Top of Funnel' : 'Huni Üstü' },
                  { label: isEn ? 'Consideration Content' : 'Değerlendirme İçeriği', sub: isEn ? 'Comparisons / Guides' : 'Karşılaştırma / Rehber', w: '75%', renk: '#f59e0b', pct: isEn ? 'Mid Funnel' : 'Huni Ortası' },
                  { label: isEn ? 'Decision Content' : 'Karar İçeriği', sub: isEn ? 'Case studies / Pricing' : 'Vakalar / Fiyatlandırma', w: '50%', renk: 'var(--orange)', pct: isEn ? 'Bottom Funnel' : 'Huni Altı' },
                  { label: isEn ? 'Conversion' : 'Dönüşüm', sub: isEn ? 'Contact / Book a call' : 'İletişim / Randevu', w: '30%', renk: '#16a34a', pct: isEn ? 'Action' : 'Aksiyon' },
                ].map((f, i) => (
                  <div className={__si.saRzEY7} key={i} style={{ width: f.w }}>
                    <div className={__si.sRrhRbn} style={{ background: f.renk + '18', borderRadius: '8px', border: `1px solid ${f.renk}30` }}>
                      <div>
                        <div className={__si.sPxCzi4}>{f.label}</div>
                        <div className={__si.s1ORBhr}>{f.sub}</div>
                      </div>
                      <span className={__si.sO5pzme} style={{ color: f.renk, background: f.renk + '15' }}>{f.pct}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Hizmetler */}
        <section className={__si.stfaFqA}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.slIFV7V}>{t.hizmetler_h2}</h2>
            <div className={__si.sFx2w6u} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {hizmetler.map((h, i) => (
                <div className={__si.sPDZPBr} key={i}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(14,165,233,0.1)'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#eee' }}>
                  <div className={__si.sEVrmHA}>{h.ikon}</div>
                  <h3 className={__si.sAcLdKF}>{h.baslik}</h3>
                  <p className={__si.sjTKrKs}>{h.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Süreç */}
        <section className={__si.sOlPVJM}>
          <div className={__si.swj1Pn6}>
            <h2 className={__si.sC0QCAk}>{t.surec_h2}</h2>
            <div className={__si.sxzz4Rd} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {surec.map((s, i) => (
                <div className={__si.saRwfTm} key={i}>
                  <div className={__si.svJ1NxW}>{s.no}</div>
                  <h3 className={__si.sKopwb8}>{s.baslik}</h3>
                  <p className={__si.sTEpYnM}>{s.detay}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SSS */}
        <section className={__si.s5j734z}>
          <div className={__si.st1GXny}>
            <h2 className={__si.sI7x4dP}>{t.faq_h2}</h2>
            <div className={__si.skFQ7HG}>
              {faqlar.map((f, i) => (
                <div className={__si.sOxsP7M} key={i}>
                  <button className={__si.sMS5io1} onClick={() => setAktifFaq(aktifFaq === i ? null : i)}>
                    <span className={__si.sjbE9NT}>{f.s}</span>
                    <span className={__si.sw4kTDk} style={{ transform: aktifFaq === i ? 'rotate(45deg)' : 'none' }}>+</span>
                  </button>
                  {aktifFaq === i && (
                    <div className={__si.sU6dUqF}>
                      <p className={__si.sflM21W}>{f.c}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* İlgili rehberler (components/IlgiliRehberler.js) */}
        <IlgiliRehberler sluglar={['icerik-stratejisi', 'anahtar-kelime-arastirmasi', 'saglik-seo', 'e-ticaret-seo']} isEn={isEn} stil={{ padding: '56px 16px 24px' }} />
        {/* CTA */}
        <section className={__si.sNpx7D8} style={{ position: 'relative' }}>
          <div className={__si.stZgXhp} style={{ position: 'absolute' }} />
          <div className={__si.s0k64WP} style={{ position: 'relative' }}>
            <div className={__si.sZdp4Jb}>✍️</div>
            <h2 className={__si.s6DOzpF}>{t.cta_h2}</h2>
            <p className={__si.sf8mdf8}>{t.cta_desc}</p>
            <Link className={__si.s6P4vFj} href={isEn ? '/en/contact' : '/iletisim'}>{t.cta_btn}</Link>
          </div>
        </section>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `@media(max-width:768px){section>div{grid-template-columns: minmax(0, 1fr) !important;gap:24px!important;}section{padding-left:16px!important;padding-right:16px!important;}}` }} />
    </>
  )
}
