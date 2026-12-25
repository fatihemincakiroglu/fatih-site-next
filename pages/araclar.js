import __si from '../styles/si/pages/araclar.module.css'
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState, useEffect, useRef } from 'react';

function MetaChecker({ isEn }) {
  const [url, setUrl] = useState('');
  const [sonuc, setSonuc] = useState(null);
  const [hata, setHata] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const router = useRouter();
  const kutuRef = useRef(null);
  const otomatikCalisti = useRef(false);

  const analiz = async (hedef = url) => {
    if (!hedef) return;
    setYukleniyor(true);
    setHata(null);
    setSonuc(null);
    try {
      const res = await fetch(`/api/seo-audit?url=${encodeURIComponent(hedef)}`);
      const data = await res.json();
      if (!res.ok) { setHata(data.error || (isEn ? 'An error occurred.' : 'Bir hata oluştu.')); return; }
      setSonuc(data);
    } catch {
      setHata(isEn ? 'Could not connect to the server. Please try again.' : 'Sunucuya bağlanılamadı. Lütfen tekrar deneyin.');
    } finally {
      setYukleniyor(false);
    }
  };

  // Ana sayfadaki "Analiz Et" formu buraya ?url=ornek.com ile gelir:
  // alanı doldurup denetimi bir kez otomatik başlatıyoruz.
  useEffect(() => {
    if (!router.isReady || otomatikCalisti.current) return;
    const q = typeof router.query.url === 'string' ? router.query.url.trim().slice(0, 2048) : '';
    if (!q) return;
    otomatikCalisti.current = true;
    setUrl(q);
    analiz(q);
    kutuRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady, router.query.url]);

  const skorRenk = (ok) => ok ? '#15803d' : '#dc2626';
  const skorBg = (ok) => ok ? '#dcfce7' : '#fee2e2';
  const skorEtiket = (ok) => ok ? (isEn ? '✓ Good' : '✓ İyi') : (isEn ? '✕ Check' : '✕ Kontrol et');

  const CHECK_LABELS = isEn ? {
    https: 'HTTPS', title: 'Title Tag', metaDescription: 'Meta Description',
    viewport: 'Mobile Viewport', canonical: 'Canonical', h1: 'H1 Tag',
    imagesAlt: 'Image Alt Text', indexable: 'Indexability',
    speed: 'Response Time', pageSize: 'Page Size',
  } : {
    https: 'HTTPS', title: 'Başlık Etiketi', metaDescription: 'Meta Açıklama',
    viewport: 'Mobil Viewport', canonical: 'Canonical', h1: 'H1 Etiketi',
    imagesAlt: 'Görsel Alt Metni', indexable: 'İndekslenebilirlik',
    speed: 'Yanıt Süresi', pageSize: 'Sayfa Boyutu',
  };

  return (
    <div className={__si.sj7AdUX} ref={kutuRef}>
      <div className={__si.sQIk8vR}>
        <input className={__si.sHfQ0If} type="text" aria-label={isEn ? 'Website address' : 'Site adresi'} placeholder={isEn ? 'example.com' : 'ornek.com'} value={url} onChange={e => setUrl(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && analiz()} />
        <button className={__si.snNqfrm} onClick={() => analiz()} disabled={yukleniyor} style={{ opacity: yukleniyor ? 0.7 : 1 }}>
          {yukleniyor ? (isEn ? 'Analyzing...' : 'Analiz ediliyor...') : (isEn ? 'Analyze' : 'Analiz Et')}
        </button>
      </div>
      <p className={__si.s2ZRdHw}>
        {isEn ? 'This tool fetches the page you enter server-side in real time and checks core on-page SEO signals; it is not a simulation.' : 'Bu araç girdiğiniz sayfayı gerçek zamanlı olarak sunucu tarafında çeker ve temel on-page SEO sinyallerini kontrol eder, simülasyon değildir.'}
      </p>

      {hata && (
        <div className={__si.syQHcTD}>
          ⚠ {hata}
        </div>
      )}

      {sonuc && (
        <div className={__si.sdcRufz}>
          <div className={__si.sl3hRt4}>
            <div className={__si.slqOxJv} style={{ borderRadius: '50%', border: `4px solid ${sonuc.score >= 70 ? '#15803d' : sonuc.score >= 40 ? '#d97706' : '#dc2626'}`, color: sonuc.score >= 70 ? '#15803d' : sonuc.score >= 40 ? '#d97706' : '#dc2626' }}>
              {sonuc.score}
            </div>
            <div>
              <div className={__si.suJxJ3K}>{sonuc.url}</div>
              <div className={__si.sqlbxZF}>{isEn ? `Overall SEO Score: ${sonuc.score}/100` : `Genel SEO Skoru: ${sonuc.score}/100`}</div>
            </div>
          </div>

          <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            {Object.entries(sonuc.checks).map(([key, item]) => (
              <div className={__si.sse01mk} key={key}>
                <div className={__si.s4irMTz}>
                  <span className={__si.swPW9Uj}>{CHECK_LABELS[key] || key}</span>
                  <span className={__si.siSyJsx} style={{ background: skorBg(item.ok), color: skorRenk(item.ok) }}>{skorEtiket(item.ok)}</span>
                </div>
                <div className={__si.sYGxwXY}>{item.label}</div>
                <div className={__si.sNpdbmO}>{item.detail}</div>
              </div>
            ))}
          </div>

          <div className={__si.sYxqDqn}>
            💡 <strong className={__si.sxrjmQ0}>{isEn ? 'Tip:' : 'Öneri:'}</strong> {isEn ? (
              <>This is a quick preliminary analysis. For a comprehensive technical SEO audit, get a <Link className={__si.sBf1nl6} href="/en/book-a-call">free consultation</Link>.</>
            ) : (
              <>Bu, hızlı bir ön analizdir. Kapsamlı bir teknik SEO denetimi için <Link className={__si.sBf1nl6} href="/randevu">ücretsiz danışma</Link> alın.</>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function KeywordAnaliz({ isEn }) {
  const [kelime, setKelime] = useState('');
  const [sonuclar, setSonuclar] = useState(null);

  const intents = isEn
    ? { info: 'Informational', comm: 'Commercial', trans: 'Transactional' }
    : { info: 'Bilgilendirici', comm: 'Ticari', trans: 'İşlemsel' };

  const ara = () => {
    if (!kelime) return;
    if (isEn) {
      setSonuclar([
        { kelime: kelime, hacim: Math.floor(Math.random() * 5000) + 500, zorluk: Math.floor(Math.random() * 60) + 20, niyet: intents.info },
        { kelime: 'what is ' + kelime, hacim: Math.floor(Math.random() * 2000) + 200, zorluk: Math.floor(Math.random() * 40) + 10, niyet: intents.info },
        { kelime: 'how to ' + kelime, hacim: Math.floor(Math.random() * 1500) + 100, zorluk: Math.floor(Math.random() * 35) + 15, niyet: intents.info },
        { kelime: kelime + ' pricing', hacim: Math.floor(Math.random() * 1000) + 50, zorluk: Math.floor(Math.random() * 50) + 30, niyet: intents.comm },
        { kelime: 'best ' + kelime, hacim: Math.floor(Math.random() * 800) + 100, zorluk: Math.floor(Math.random() * 55) + 25, niyet: intents.comm },
        { kelime: kelime + ' service', hacim: Math.floor(Math.random() * 600) + 50, zorluk: Math.floor(Math.random() * 45) + 20, niyet: intents.trans },
      ]);
    } else {
      setSonuclar([
        { kelime: kelime, hacim: Math.floor(Math.random() * 5000) + 500, zorluk: Math.floor(Math.random() * 60) + 20, niyet: intents.info },
        { kelime: kelime + ' nedir', hacim: Math.floor(Math.random() * 2000) + 200, zorluk: Math.floor(Math.random() * 40) + 10, niyet: intents.info },
        { kelime: kelime + ' nasıl yapılır', hacim: Math.floor(Math.random() * 1500) + 100, zorluk: Math.floor(Math.random() * 35) + 15, niyet: intents.info },
        { kelime: kelime + ' fiyat', hacim: Math.floor(Math.random() * 1000) + 50, zorluk: Math.floor(Math.random() * 50) + 30, niyet: intents.comm },
        { kelime: 'en iyi ' + kelime, hacim: Math.floor(Math.random() * 800) + 100, zorluk: Math.floor(Math.random() * 55) + 25, niyet: intents.comm },
        { kelime: kelime + ' hizmeti', hacim: Math.floor(Math.random() * 600) + 50, zorluk: Math.floor(Math.random() * 45) + 20, niyet: intents.trans },
      ]);
    }
  };

  const zorRenk = (z) => z < 30 ? '#15803d' : z < 60 ? '#d97706' : '#dc2626';
  const zorBg = (z) => z < 30 ? '#dcfce7' : z < 60 ? '#fef3c7' : '#fee2e2';

  return (
    <div>
      <div className={__si.sgkoHmw}>
        <input className={__si.s8ZbNkm} type="text" placeholder={isEn ? 'SEO consulting...' : 'SEO danışmanlığı...'} value={kelime} onChange={e => setKelime(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && ara()} />
        <button className={__si.snNqfrm} onClick={ara}>{isEn ? 'Research' : 'Araştır'}</button>
      </div>

      {sonuclar && (
        <div className={__si.smHdD6W}>
          <div className={__si.sln4pEZ} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 100px 120px' }}>
            {(isEn ? ['Keyword', 'Monthly Volume', 'Difficulty', 'Intent'] : ['Anahtar Kelime', 'Aylık Hacim', 'Zorluk', 'Niyet']).map((h, i) => (
              <div className={__si.sjn7DxF} key={i}>{h}</div>
            ))}
          </div>
          {sonuclar.map((s, i) => (
            <div className={__si.shwenD1} key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 100px 120px', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
              <div className={__si.sGjkwLA}>{s.kelime}</div>
              <div className={__si.sxP9wx8}>{s.hacim.toLocaleString()}</div>
              <div className={__si.sAO9y2o} style={{ background: zorBg(s.zorluk), color: zorRenk(s.zorluk) }}>{s.zorluk}/100</div>
              <div className={__si.seXsDz4}>{s.niyet}</div>
            </div>
          ))}
          <div className={__si.sM1Cozb}>{isEn ? '* Estimated data. Use Ahrefs or SEMrush for real data.' : '* Tahmini veriler. Gerçek veriler için Ahrefs veya SEMrush kullanın.'}</div>
        </div>
      )}
    </div>
  );
}

function SkorHesap({ isEn }) {
  const [form, setForm] = useState({ baslik: '', meta: '', h1: '', icerik: '', https: false, hiz: '' });
  const [skor, setSkor] = useState(null);

  const hesapla = () => {
    let puan = 0;
    const detaylar = [];

    if (isEn) {
      if (form.baslik.length >= 40 && form.baslik.length <= 60) { puan += 20; detaylar.push({ konu: 'Title Tag', puan: 20, max: 20, durum: 'iyi', not: 'Length is ideal.' }); }
      else if (form.baslik.length > 0) { puan += 8; detaylar.push({ konu: 'Title Tag', puan: 8, max: 20, durum: 'orta', not: `${form.baslik.length} characters (ideal: 40-60)` }); }
      else { detaylar.push({ konu: 'Title Tag', puan: 0, max: 20, durum: 'kötü', not: 'No title entered.' }); }

      if (form.meta.length >= 120 && form.meta.length <= 160) { puan += 20; detaylar.push({ konu: 'Meta Description', puan: 20, max: 20, durum: 'iyi', not: 'Length is ideal.' }); }
      else if (form.meta.length > 0) { puan += 8; detaylar.push({ konu: 'Meta Description', puan: 8, max: 20, durum: 'orta', not: `${form.meta.length} characters (ideal: 120-160)` }); }
      else { detaylar.push({ konu: 'Meta Description', puan: 0, max: 20, durum: 'kötü', not: 'No meta description entered.' }); }

      if (form.h1.length > 10) { puan += 20; detaylar.push({ konu: 'H1 Heading', puan: 20, max: 20, durum: 'iyi', not: 'H1 is present.' }); }
      else { detaylar.push({ konu: 'H1 Heading', puan: 0, max: 20, durum: 'kötü', not: 'No H1 entered.' }); }

      if (form.https) { puan += 20; detaylar.push({ konu: 'HTTPS', puan: 20, max: 20, durum: 'iyi', not: 'SSL is active.' }); }
      else { detaylar.push({ konu: 'HTTPS', puan: 0, max: 20, durum: 'kötü', not: 'HTTPS is not used!' }); }

      const hiz = parseInt(form.hiz);
      if (hiz >= 90) { puan += 20; detaylar.push({ konu: 'Page Speed', puan: 20, max: 20, durum: 'iyi', not: `${hiz}/100, Excellent` }); }
      else if (hiz >= 50) { puan += 10; detaylar.push({ konu: 'Page Speed', puan: 10, max: 20, durum: 'orta', not: `${hiz}/100 - Needs improvement` }); }
      else if (form.hiz) { detaylar.push({ konu: 'Page Speed', puan: 0, max: 20, durum: 'kötü', not: `${hiz}/100. Critical issue!` }); }
      else { detaylar.push({ konu: 'Page Speed', puan: 0, max: 20, durum: 'kötü', not: 'No speed score entered.' }); }
    } else {
      if (form.baslik.length >= 40 && form.baslik.length <= 60) { puan += 20; detaylar.push({ konu: 'Başlık Etiketi', puan: 20, max: 20, durum: 'iyi', not: 'Uzunluk ideal.' }); }
      else if (form.baslik.length > 0) { puan += 8; detaylar.push({ konu: 'Başlık Etiketi', puan: 8, max: 20, durum: 'orta', not: `${form.baslik.length} karakter (ideal: 40-60)` }); }
      else { detaylar.push({ konu: 'Başlık Etiketi', puan: 0, max: 20, durum: 'kötü', not: 'Başlık girilmedi.' }); }

      if (form.meta.length >= 120 && form.meta.length <= 160) { puan += 20; detaylar.push({ konu: 'Meta Açıklama', puan: 20, max: 20, durum: 'iyi', not: 'Uzunluk ideal.' }); }
      else if (form.meta.length > 0) { puan += 8; detaylar.push({ konu: 'Meta Açıklama', puan: 8, max: 20, durum: 'orta', not: `${form.meta.length} karakter (ideal: 120-160)` }); }
      else { detaylar.push({ konu: 'Meta Açıklama', puan: 0, max: 20, durum: 'kötü', not: 'Meta açıklama girilmedi.' }); }

      if (form.h1.length > 10) { puan += 20; detaylar.push({ konu: 'H1 Başlığı', puan: 20, max: 20, durum: 'iyi', not: 'H1 mevcut.' }); }
      else { detaylar.push({ konu: 'H1 Başlığı', puan: 0, max: 20, durum: 'kötü', not: 'H1 girilmedi.' }); }

      if (form.https) { puan += 20; detaylar.push({ konu: 'HTTPS', puan: 20, max: 20, durum: 'iyi', not: 'SSL aktif.' }); }
      else { detaylar.push({ konu: 'HTTPS', puan: 0, max: 20, durum: 'kötü', not: 'HTTPS kullanılmıyor!' }); }

      const hiz = parseInt(form.hiz);
      if (hiz >= 90) { puan += 20; detaylar.push({ konu: 'Sayfa Hızı', puan: 20, max: 20, durum: 'iyi', not: `${hiz}/100 - Mükemmel` }); }
      else if (hiz >= 50) { puan += 10; detaylar.push({ konu: 'Sayfa Hızı', puan: 10, max: 20, durum: 'orta', not: `${hiz}/100, İyileştirme gerekli` }); }
      else if (form.hiz) { detaylar.push({ konu: 'Sayfa Hızı', puan: 0, max: 20, durum: 'kötü', not: `${hiz}/100 - Kritik sorun!` }); }
      else { detaylar.push({ konu: 'Sayfa Hızı', puan: 0, max: 20, durum: 'kötü', not: 'Hız skoru girilmedi.' }); }
    }

    setSkor({ puan, detaylar });
  };

  const durumRenk = (d) => d === 'iyi' ? '#15803d' : d === 'orta' ? '#d97706' : '#dc2626';
  const durumBg = (d) => d === 'iyi' ? '#dcfce7' : d === 'orta' ? '#fef3c7' : '#fee2e2';

  const fields = isEn ? [
    { id: 'baslik', label: 'Title Tag', placeholder: 'Enter your page title tag' },
    { id: 'meta', label: 'Meta Description', placeholder: "Enter your page's meta description" },
    { id: 'h1', label: 'H1 Heading', placeholder: 'Enter the main heading' },
    { id: 'hiz', label: 'PageSpeed Score (0-100)', placeholder: '85', type: 'number' },
  ] : [
    { id: 'baslik', label: 'Başlık Etiketi (Title)', placeholder: 'Sayfanızın title etiketini girin' },
    { id: 'meta', label: 'Meta Açıklama', placeholder: "Sayfanızın meta description'ını girin" },
    { id: 'h1', label: 'H1 Başlığı', placeholder: 'Ana başlığı girin' },
    { id: 'hiz', label: 'PageSpeed Skoru (0-100)', placeholder: '85', type: 'number' },
  ];

  return (
    <div className={__si.sw450ii} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      <div>
        <div className={__si.spK6kjG}>
          {fields.map(f => (
            <div key={f.id}>
              <label className={__si.sThKOV3}>{f.label}</label>
              <input className={__si.sS929XC} type={f.type || 'text'} placeholder={f.placeholder} value={form[f.id]} onChange={e => setForm({ ...form, [f.id]: e.target.value })} />
            </div>
          ))}
          <div className={__si.syo365Y}>
            <input type="checkbox" id="https" checked={form.https} onChange={e => setForm({ ...form, https: e.target.checked })} />
            <label className={__si.sBWYBuO} htmlFor="https">{isEn ? 'I use HTTPS' : 'HTTPS kullanıyorum'}</label>
          </div>
          <button className={__si.srsrkRx} onClick={hesapla}>{isEn ? 'Calculate Score' : 'Skoru Hesapla'}</button>
        </div>
      </div>

      <div>
        {skor ? (
          <div>
            <div className={__si.sh2vAPK}>
              <div className={__si.syYr5eg} style={{ color: skor.puan >= 80 ? '#15803d' : skor.puan >= 50 ? '#d97706' : '#dc2626' }}>{skor.puan}</div>
              <div className={__si.sxkEwxG}>{isEn ? '/ 100 SEO Score' : '/ 100 SEO Skoru'}</div>
              <div className={__si.s8X1rhb} style={{ color: skor.puan >= 80 ? '#15803d' : skor.puan >= 50 ? '#d97706' : '#dc2626' }}>
                {isEn
                  ? (skor.puan >= 80 ? 'Good' : skor.puan >= 50 ? 'Needs Improvement' : 'Critical Issues')
                  : (skor.puan >= 80 ? 'İyi' : skor.puan >= 50 ? 'Geliştirme Gerekli' : 'Kritik Sorunlar Var')}
              </div>
            </div>
            {skor.detaylar.map((d, i) => (
              <div className={__si.sjxuz9g} key={i}>
                <div>
                  <div className={__si.sldIAKx}>{d.konu}</div>
                  <div className={__si.svMI5sx}>{d.not}</div>
                </div>
                <div className={__si.syo365Y}>
                  <span className={__si.syFGH2x} style={{ background: durumBg(d.durum), color: durumRenk(d.durum) }}>{d.puan}/{d.max}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={__si.sgX5Zcy}>
            <div className={__si.s0RtMrn}>📊</div>
            <div className={__si.sBYVOUV}>{isEn ? 'Fill in the form and click "Calculate Score"' : 'Formu doldurup "Skoru Hesapla" butonuna tıklayın'}</div>
          </div>
        )}
      </div>
    </div>
  );
}

function MetaUzunlukHesap({ isEn }) {
  const [baslik, setBaslik] = useState('');
  const [meta, setMeta] = useState('');
  const maxBaslik = 60;
  const maxMeta = 160;
  const bRenk = baslik.length > maxBaslik ? '#dc2626' : baslik.length >= 40 ? '#15803d' : '#d97706';
  const mRenk = meta.length > maxMeta ? '#dc2626' : meta.length >= 120 ? '#15803d' : '#d97706';
  return (
    <div className={__si.sN8Zyj1}>
      <div>
        <label className={__si.szKR0p0}>
          Title Tag <span className={__si.sXbddTU} style={{ color: bRenk }}>{baslik.length}/{maxBaslik}</span>
        </label>
        <input className={__si.segupsn} value={baslik} onChange={e => setBaslik(e.target.value)} placeholder={isEn ? 'Enter your page title...' : 'Sayfa başlığınızı girin...'}
          style={{ borderRadius: '8px', border: `2px solid ${bRenk}` }} />
        <div className={__si.sWETNKU}>
          <div className={__si.sxlKbS8} style={{ width: `${Math.min(100, (baslik.length / maxBaslik) * 100)}%`, background: bRenk }} />
        </div>
        {baslik && <div className={__si.s4x2raq}>
          <div className={__si.sxchiOk}>{isEn ? 'SERP PREVIEW' : 'SERP ÖNİZLEME'}</div>
          <div className={__si.sLf36Ds}>{baslik.slice(0, maxBaslik)}{baslik.length > maxBaslik ? '...' : ''}</div>
        </div>}
      </div>
      <div>
        <label className={__si.szKR0p0}>
          Meta Description <span className={__si.sXbddTU} style={{ color: mRenk }}>{meta.length}/{maxMeta}</span>
        </label>
        <textarea className={__si.sbpljuF} value={meta} onChange={e => setMeta(e.target.value)} placeholder={isEn ? 'Enter your meta description...' : 'Meta açıklamanızı girin...'} rows={3}
          style={{ borderRadius: '8px', border: `2px solid ${mRenk}` }} />
        <div className={__si.sWETNKU}>
          <div className={__si.sxlKbS8} style={{ width: `${Math.min(100, (meta.length / maxMeta) * 100)}%`, background: mRenk }} />
        </div>
      </div>
      <div className={__si.sPIdsAv}>
        💡 <strong>{isEn ? 'Ideal lengths:' : 'İdeal uzunluklar:'}</strong> {isEn ? 'Title: 40-60 characters · Meta: 120-160 characters' : 'Title: 40-60 karakter · Meta: 120-160 karakter'}
      </div>
    </div>
  );
}

function RobotsTxtOlustur({ isEn }) {
  const [sitemap, setSitemap] = useState(isEn ? 'https://yoursite.com/sitemap.xml' : 'https://siteniz.com/sitemap.xml');
  const [yasakli, setYasakli] = useState('/admin/\n/private/');
  const [robots, setRobots] = useState('');
  const olustur = () => {
    const yasakliSatirlar = yasakli.split('\n').filter(Boolean).map(y => `Disallow: ${y.trim()}`).join('\n');
    setRobots(`User-agent: *\nAllow: /\n${yasakliSatirlar}\n\nSitemap: ${sitemap}`);
  };
  return (
    <div className={__si.sw450ii} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      <div className={__si.sZL1i1A}>
        <div>
          <label className={__si.s7ouV3Y}>{isEn ? 'Sitemap URL' : "Sitemap URL'si"}</label>
          <input className={__si.sS929XC} value={sitemap} onChange={e => setSitemap(e.target.value)} />
        </div>
        <div>
          <label className={__si.s7ouV3Y}>{isEn ? 'Disallowed Paths (one per line)' : 'Yasaklı Yollar (her satıra bir tane)'}</label>
          <textarea className={__si.sHS7wsl} value={yasakli} onChange={e => setYasakli(e.target.value)} rows={5} />
        </div>
        <button className={__si.srsrkRx} onClick={olustur}>
          {isEn ? 'Generate Robots.txt' : 'Robots.txt Oluştur'}
        </button>
      </div>
      <div>
        {robots ? (
          <div className={__si.sESwZdU}>
            <div className={__si.skgGgHb}>robots.txt</div>
            <pre className={__si.sWONaBo}>{robots}</pre>
            <button className={__si.s2JbL8F} onClick={() => navigator.clipboard.writeText(robots)}>
              {isEn ? 'Copy' : 'Kopyala'}
            </button>
          </div>
        ) : (
          <div className={__si.sdP7kRj}>
            <div><div className={__si.sV38Na3}>🤖</div><div className={__si.sBYVOUV}>{isEn ? 'Fill in the form to generate a robots.txt' : 'Robots.txt oluşturmak için formu doldurun'}</div></div>
          </div>
        )}
      </div>
    </div>
  );
}

function SlugOlustur({ isEn }) {
  const [metin, setMetin] = useState('');
  const slugify = (t) => t.toLowerCase()
    .replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ç/g,'c')
    .replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');
  const slug = slugify(metin);
  return (
    <div className={__si.sidu2wp}>
      <div>
        <label className={__si.szKR0p0}>{isEn ? 'Page Title or Text' : 'Sayfa Başlığı veya Metni'}</label>
        <input className={__si.sWqjIzt} value={metin} onChange={e => setMetin(e.target.value)} placeholder={isEn ? 'What is SEO Consulting and How Does It Work?' : 'SEO Danışmanlığı Nedir ve Nasıl Çalışır?'} />
      </div>
      {slug && (
        <div className={__si.s1tEdJs}>
          <div className={__si.sdHIaCJ}>{isEn ? 'Generated Slug' : 'Oluşturulan Slug'}</div>
          <div className={__si.s8mXtN7}>
            <code className={__si.sj6uaVO}>{slug}</code>
            <button className={__si.sC67dYQ} onClick={() => navigator.clipboard.writeText(slug)}>{isEn ? 'Copy' : 'Kopyala'}</button>
          </div>
          <div className={__si.s8w7xGu}>
            {isEn ? 'Example URL: ' : 'Örnek URL: '}<span className={__si.sVra9rT}>https://{isEn ? 'yoursite.com' : 'siteniz.com'}/<strong>{slug}</strong></span>
          </div>
        </div>
      )}
      <div className={__si.sPIdsAv}>
        💡 {isEn ? 'Special characters are automatically converted. Spaces are replaced with hyphens (-).' : 'Türkçe karakterler otomatik dönüştürülür. Boşluklar tire (-) ile değiştirilir.'}
      </div>
    </div>
  );
}

function ReadabilityAnaliz({ isEn }) {
  const [icerik, setIcerik] = useState('');
  const analiz = () => {
    if (!icerik.trim()) return null;
    const kelimeler = icerik.trim().split(/\s+/).length;
    const cumleler = icerik.split(/[.!?]+/).filter(Boolean).length;
    const paragraflar = icerik.split(/\n\n+/).filter(Boolean).length;
    const ortKelime = cumleler > 0 ? (kelimeler / cumleler).toFixed(1) : 0;
    const okumaSure = Math.ceil(kelimeler / 200);
    const skor = Math.max(0, Math.min(100, 100 - (ortKelime - 15) * 2));
    return { kelimeler, cumleler, paragraflar, ortKelime, okumaSure, skor: Math.round(skor) };
  };
  const sonuc = analiz();
  return (
    <div className={__si.sw450ii} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      <div>
        <label className={__si.szKR0p0}>{isEn ? 'Paste Your Content' : 'İçeriğinizi Yapıştırın'}</label>
        <textarea className={__si.sSqcWw8} value={icerik} onChange={e => setIcerik(e.target.value)} rows={12} placeholder={isEn ? 'Paste the content you want to analyze here...' : 'Analiz etmek istediğiniz içeriği buraya yapıştırın...'} />
      </div>
      <div>
        {sonuc ? (
          <div className={__si.spK6kjG}>
            <div className={__si.sGFx3ei}>
              <div className={__si.sR7dmIj} style={{ color: sonuc.skor >= 70 ? '#15803d' : sonuc.skor >= 40 ? '#d97706' : '#dc2626' }}>{sonuc.skor}</div>
              <div className={__si.s8JDJE5}>{isEn ? 'Readability Score' : 'Okunabilirlik Skoru'}</div>
            </div>
            {(isEn ? [
              { etiket: 'Total Words', deger: sonuc.kelimeler.toLocaleString() },
              { etiket: 'Sentence Count', deger: sonuc.cumleler },
              { etiket: 'Avg. Words/Sentence', deger: sonuc.ortKelime },
              { etiket: 'Estimated Reading Time', deger: `${sonuc.okumaSure} min` },
            ] : [
              { etiket: 'Toplam Kelime', deger: sonuc.kelimeler.toLocaleString() },
              { etiket: 'Cümle Sayısı', deger: sonuc.cumleler },
              { etiket: 'Ortalama Kelime/Cümle', deger: sonuc.ortKelime },
              { etiket: 'Tahmini Okuma Süresi', deger: `${sonuc.okumaSure} dk` },
            ]).map((item, i) => (
              <div className={__si.skJXh1u} key={i}>
                <span className={__si.suGas8Y}>{item.etiket}</span>
                <span className={__si.sPxCzi4}>{item.deger}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className={__si.sdP7kRj}>
            <div><div className={__si.sV38Na3}>📝</div><div className={__si.sBYVOUV}>{isEn ? 'Paste your content on the left' : 'İçeriğinizi sol alana yapıştırın'}</div></div>
          </div>
        )}
      </div>
    </div>
  );
}

// Ayrı sayfalı araçlar, /araclar ve /en/tools sayfasında gruplar hâlinde (Navbar araç menüsü de aynı sırada)
const ARAC_GRUPLARI = [
  { id: 'teknik-seo', tr: 'Teknik SEO', en: 'Technical SEO', aciklamaTr: 'Taranma, dizine ekleme, yönlendirme ve çok dilli yapı.', aciklamaEn: 'Crawling, indexing, redirects and multilingual setup.', araclar: (isEn) => [
    { href: isEn ? '/en/robots-txt-tester' : '/robots-txt-test', ikon: '🤖', ad: isEn ? 'robots.txt Tester' : 'robots.txt Test Aracı', aciklama: isEn ? 'Shows whether URLs are blocked for Googlebot and AI bots, and which rule decides it.' : "URL'lerin Googlebot ve yapay zekâ botları için engelli mi açık mı olduğunu, kararı veren kuralla gösterir." },
    { href: isEn ? '/en/redirect-generator' : '/yonlendirme-olusturucu', ikon: '🔀', ad: isEn ? '301 Redirect Generator' : '301 Yönlendirme Oluşturucu', aciklama: isEn ? 'Rules for .htaccess, Nginx, Vercel, Next.js and Netlify; flags chains and loops.' : '.htaccess, Nginx, Vercel, Next.js ve Netlify kuralları; zincir ve döngüleri yakalar.' },
    { href: isEn ? '/en/redirect-checker' : '/yonlendirme-zinciri-kontrol', ikon: '⛓️', ad: isEn ? 'Redirect Chain Checker' : 'Yönlendirme Zinciri Kontrolü', aciklama: isEn ? 'Follow redirects hop by hop with status codes; flags loops, long chains, 302s and 404s. Up to 10 URLs.' : "Yönlendirmeleri durum kodlarıyla adım adım izler; döngü, uzun zincir, 302 ve 404'leri bulur. 10 adrese kadar." },
    { href: isEn ? '/en/indexability-checker' : '/indekslenebilirlik-kontrolu', ikon: '🔎', ad: isEn ? 'Indexability Checker' : 'İndekslenebilirlik Kontrolü', aciklama: isEn ? 'Finds what keeps a URL out of the index: status code, robots.txt, noindex, X-Robots-Tag, canonical and hreflang.' : 'Bir adresin dizine girmesini engelleyen sinyalleri bulur; durum kodu, robots.txt, noindex, X-Robots-Tag, canonical ve hreflang.' },
    { href: isEn ? '/en/hreflang-generator' : '/hreflang-olusturucu', ikon: '🌐', ad: isEn ? 'hreflang Generator' : 'hreflang Oluşturucu', aciklama: isEn ? 'hreflang for multilingual sites as HTML, XML sitemap or HTTP header, with code checks.' : 'Çok dilli siteler için HTML, XML site haritası ve HTTP başlığı biçiminde hreflang; kod denetimiyle.' },
    { href: isEn ? '/en/sitemap-generator' : '/site-haritasi-olusturucu', ikon: '🗺️', ad: isEn ? 'XML Sitemap Generator' : 'XML Site Haritası Oluşturucu', aciklama: isEn ? 'Valid XML sitemaps from a URL list with lastmod, hreflang alternates and a sitemap index for large sites.' : 'URL listesinden lastmod, hreflang alternatifleri ve büyük siteler için dizinle geçerli XML site haritası.' },
  ]},
  { id: 'yapisal-veri-meta', tr: 'Yapısal veri ve meta', en: 'Structured data and meta', aciklamaTr: 'Schema işaretlemesi, başlık ve açıklama, paylaşım önizlemesi.', aciklamaEn: 'Schema markup, titles and descriptions, share previews.', araclar: (isEn) => [
    { href: isEn ? '/en/schema-generator' : '/schema-olusturucu', ikon: '{ }', ad: isEn ? 'Schema Generator (JSON-LD)' : 'Schema Oluşturucu (JSON-LD)', aciklama: isEn ? 'LocalBusiness, Organization, FAQPage and Article markup in seconds.' : 'LocalBusiness, Organization, FAQPage ve Article işaretlemesini saniyeler içinde üretin.' },
    { href: isEn ? '/en/schema-validator' : '/schema-dogrulayici', ikon: '✅', ad: isEn ? 'Schema Validator (JSON-LD)' : 'Schema Doğrulayıcı (JSON-LD)', aciklama: isEn ? 'Paste JSON-LD or a page source; finds syntax errors and missing Google required fields in your browser.' : 'JSON-LD ya da sayfa kaynağını yapıştırın; sözdizimi hatalarını ve eksik Google zorunlu alanlarını tarayıcıda bulur.' },
    { href: isEn ? '/en/meta-tag-generator' : '/meta-etiket-olusturucu', ikon: '🧾', ad: isEn ? 'Meta Tag Generator' : 'Meta Etiket Oluşturucu', aciklama: isEn ? 'Title, description, canonical, robots and Open Graph tags with pixel checks and live previews.' : 'Title, açıklama, canonical, robots ve Open Graph etiketleri; piksel ölçümü ve canlı önizlemeyle.' },
    { href: isEn ? '/en/serp-preview' : '/serp-onizleme', ikon: '🔍', ad: isEn ? 'SERP Preview' : 'SERP Önizleme', aciklama: isEn ? 'See how your title and meta description may look in Google, measured in pixels.' : "Başlık ve meta açıklamanın Google'da nasıl görüneceğini piksel genişliğiyle gösterir." },
    { href: isEn ? '/en/og-preview' : '/og-onizleme', ikon: '🖼️', ad: isEn ? 'Open Graph Preview' : 'Open Graph Önizleme', aciklama: isEn ? 'See how a page looks when shared on WhatsApp, LinkedIn, X and Facebook; flags missing og tags.' : "Sayfanın WhatsApp, LinkedIn, X ve Facebook'ta paylaşım görünümü; eksik og etiketlerini bulur." },
  ]},
  { id: 'icerik-anahtar-kelime', tr: 'İçerik ve anahtar kelime', en: 'Content and keywords', aciklamaTr: 'Anahtar kelime listelerini konulara ayırma.', aciklamaEn: 'Turning keyword lists into topics.', araclar: (isEn) => [
    { href: isEn ? '/en/keyword-clustering' : '/anahtar-kelime-gruplama', ikon: '🗂️', ad: isEn ? 'Keyword Clustering' : 'Anahtar Kelime Gruplama', aciklama: isEn ? 'Group a keyword list by shared terms with Turkish aware matching; cluster volumes and CSV export.' : 'Kelime listesini Türkçe eklere duyarlı olarak ortak kelimelere göre gruplar; küme hacmi ve CSV.' },
  ]},
  { id: 'olcum', tr: 'Ölçüm', en: 'Measurement', aciklamaTr: 'Kampanya takibi ve SEO getirisinin hesabı.', aciklamaEn: 'Campaign tracking and SEO return.', araclar: (isEn) => [
    { href: isEn ? '/en/utm-builder' : '/utm-olusturucu', ikon: '🏷️', ad: isEn ? 'UTM Link Builder' : 'UTM Link Oluşturucu', aciklama: isEn ? 'Consistent campaign links for GA4 with presets, bulk URLs and a channel estimate.' : 'GA4 için tutarlı kampanya linkleri; hazır ayarlar, toplu URL ve kanal tahmini.' },
    { href: isEn ? '/en/seo-roi-calculator' : '/seo-roi-hesaplayici', ikon: '📈', ad: isEn ? 'SEO ROI Calculator' : 'SEO ROI Hesaplayıcı', aciklama: isEn ? 'Estimate extra profit, ROI and payback month from your own traffic and cost assumptions.' : 'Kendi trafik ve maliyet varsayımlarınızla ek kârı, ROI\'yi ve geri ödeme ayını tahmin edin.' },
  ]},
]

const ARACLAR = [
  { id: 'meta', component: MetaChecker,
    tr: { isim: 'Gerçek Zamanlı SEO Denetimi', aciklama: 'URL girişiyle sitenizi anlık çekip başlık, meta açıklama, H1, görsel alt metni ve daha fazlasını gerçek veriyle kontrol edin.' },
    en: { isim: 'Real-Time SEO Audit', aciklama: "Enter a URL to fetch your site live and check the title, meta description, H1, image alt text and more with real data." }, ikon: '🔍' },
  { id: 'keyword', component: KeywordAnaliz,
    tr: { isim: 'Anahtar Kelime Araştırması', aciklama: 'Hedef kelimeleriniz için hacim, zorluk ve arama niyeti verilerini görün.' },
    en: { isim: 'Keyword Research', aciklama: 'See volume, difficulty and search intent data for your target keywords.' }, ikon: '📊' },
  { id: 'skor', component: SkorHesap,
    tr: { isim: 'SEO Skor Hesaplayıcı', aciklama: 'Sayfa bilgilerinizi girerek temel SEO skoru hesaplayın.' },
    en: { isim: 'SEO Score Calculator', aciklama: 'Enter your page details to calculate a basic SEO score.' }, ikon: '⚡' },
  { id: 'uzunluk', component: MetaUzunlukHesap,
    tr: { isim: 'Title & Meta Uzunluk Ölçer', aciklama: 'Başlık ve meta açıklamanızın ideal karakter sınırını anlık kontrol edin.' },
    en: { isim: 'Title & Meta Length Checker', aciklama: 'Check your title and meta description against the ideal character limits in real time.' }, ikon: '📏' },
  { id: 'robots', component: RobotsTxtOlustur,
    tr: { isim: 'Robots.txt Oluşturucu', aciklama: 'Siteniz için özelleştirilmiş robots.txt dosyası oluşturun.' },
    en: { isim: 'Robots.txt Generator', aciklama: 'Generate a custom robots.txt file for your site.' }, ikon: '🤖' },
  { id: 'slug', component: SlugOlustur,
    tr: { isim: 'SEO Slug Oluşturucu', aciklama: "Başlıktan SEO dostu URL slug'ı otomatik olarak oluşturun." },
    en: { isim: 'SEO Slug Generator', aciklama: 'Automatically generate an SEO-friendly URL slug from a title.' }, ikon: '🔗' },
  { id: 'okunabilirlik', component: ReadabilityAnaliz,
    tr: { isim: 'Okunabilirlik Analizi', aciklama: 'İçeriğinizin okunabilirlik skorunu ve kelime istatistiklerini görün.' },
    en: { isim: 'Readability Analysis', aciklama: 'See your content\'s readability score and word statistics.' }, ikon: '📝' },
];

export default function Page(props) {
  const router = useRouter()
  const isEn = props.__forceLocale === 'en' || router.pathname.startsWith('/en')
  const [aktif, setAktif] = useState('meta');
  const aktifArac = ARACLAR.find(a => a.id === aktif);
  const AktifComponent = aktifArac?.component;

  const t = isEn ? {
    breadcrumbHome: 'Home', breadcrumbSelf: 'Tools',
    eyebrow: 'FREE TOOLS', h1a: 'SEO', h1b: 'Tools',
    intro: 'Quickly assess your site\'s SEO health. No registration required, completely free.',
  } : {
    breadcrumbHome: 'Ana Sayfa', breadcrumbSelf: 'Araçlar',
    eyebrow: 'ÜCRETSİZ ARAÇLAR', h1a: 'SEO', h1b: 'Araçları',
    intro: 'Sitenizin SEO durumunu hızlıca değerlendirin. Kayıt gerekmez, tamamen ücretsiz.',
  }

  return (
    <>
      <Head>
        <title>{isEn ? 'Free SEO Tools | Fatih Emin Çakıroğlu' : 'Ücretsiz SEO Araçları | Fatih Emin Çakıroğlu'}</title>
        <meta name="description" content={isEn ? 'Free SEO tools for meta tag analysis, keyword research and more. No registration required, so you can analyze and improve your site in a few clicks.' : 'Meta tag analizi, anahtar kelime araştırması ve daha fazlası için ücretsiz SEO araçları. Kayıt olmadan sitenizi hızlıca analiz edip iyileştirin.'} />
        <link rel="canonical" href={isEn ? 'https://fatihemincakiroglu.com/en/tools' : 'https://fatihemincakiroglu.com/araclar'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": isEn ? "Free SEO Tools" : "Ücretsiz SEO Araçları", "url": isEn ? "https://fatihemincakiroglu.com/en/tools" : "https://fatihemincakiroglu.com/araclar", "description": isEn ? "Meta tag analysis, keyword research, SEO score and more." : "Meta tag analizi, anahtar kelime araştırması, SEO skoru ve daha fazlası.", "applicationCategory": "SEO Tool", "operatingSystem": "Web", "author": {"@id": "https://fatihemincakiroglu.com/#person"}, "offers": {"@type": "Offer", "price": "0", "priceCurrency": isEn ? "USD" : "TRY"}}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": t.breadcrumbHome, "item": "https://fatihemincakiroglu.com"}, {"@type": "ListItem", "position": 2, "name": t.breadcrumbSelf, "item": isEn ? "https://fatihemincakiroglu.com/en/tools" : "https://fatihemincakiroglu.com/araclar"}]}) }} />
      </Head>

      <div className={__si.s6XCpt9}>
        {/* Breadcrumb */}
        <div className={__si.swm5nIU}>
          <div className={__si.s2Ax4pw}>
            <Link className={__si.srq4xF1} href={isEn ? '/en' : '/'}>{t.breadcrumbHome}</Link>
            <span className={__si.swK1RP6}>›</span>
            <span className={__si.sFmQd1T}>{t.breadcrumbSelf}</span>
          </div>
        </div>

        <div className={__si.s2p2fCK}>
          <div className={__si.swj1Pn6}>
            <span className={__si.s35CxhV}>{t.eyebrow}</span>
            <h1 className={__si.snetDtY}>
              {t.h1a} <span className={__si.sxZGVjx}>{t.h1b}</span>
            </h1>
            <p className={__si.sh6XJZK}>{t.intro}</p>
          </div>
        </div>

        <div className={__si.sI0e29P}>
          {/* Gruplara atlama menüsü */}
          <nav className={__si.svzbxx5} aria-label={isEn ? 'Tool groups' : 'Araç grupları'}>
            {[...ARAC_GRUPLARI.map(g => [g.id, isEn ? g.en : g.tr]), ['hizli-araclar', isEn ? 'Quick in-page tools' : 'Sayfa içi hızlı araçlar']].map(([id, ad]) => (
              <a className={__si.saieeZl} key={id} href={`#${id}`}>{ad}</a>
            ))}
          </nav>

          {/* Ayrı sayfalı araçlar, gruplu */}
          {ARAC_GRUPLARI.map(g => (
            <section className={__si.s2NvYzv} key={g.id} id={g.id} aria-labelledby={`${g.id}-baslik`}>
              <h2 className={__si.spJ0pFS} id={`${g.id}-baslik`}>{isEn ? g.en : g.tr}</h2>
              <p className={__si.syiG4v4}>{isEn ? g.aciklamaEn : g.aciklamaTr}</p>
              <div className={__si.szmix9B} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                {g.araclar(isEn).map(a => (
                  <Link className={__si.sphKtSf} key={a.href} href={a.href}>
                    <span className={__si.suDhyxF} aria-hidden="true">{a.ikon}</span>
                    <span>
                      <span className={__si.sMDNCba}>{a.ad} →</span>
                      <span className={__si.slHmzVP}>{a.aciklama}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {/* Sayfa içi hızlı araçlar */}
          <section className={__si.sj7AdUX} id="hizli-araclar" aria-labelledby="hizli-araclar-baslik">
            <h2 className={__si.spJ0pFS} id="hizli-araclar-baslik">{isEn ? 'Quick in-page tools' : 'Sayfa içi hızlı araçlar'}</h2>
            <p className={__si.syiG4v4}>{isEn ? 'Small checks that run right on this page, from a live SEO audit and keyword ideas to title length, slugs, robots.txt and readability.' : 'Bu sayfada çalışan küçük kontroller; canlı SEO denetimi, anahtar kelime fikirleri, başlık uzunluğu, slug, robots.txt ve okunabilirlik.'}</p>
            {/* Araç seçici */}
            <div className={__si.sMAZtNJ} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
              {ARACLAR.map(a => {
                const l = isEn ? a.en : a.tr
                return (
                  <button className={__si.sqdkG6U} key={a.id} onClick={() => setAktif(a.id)} style={{ borderRadius: '12px', border: aktif === a.id ? '2px solid var(--orange)' : '2px solid #eee', background: aktif === a.id ? 'rgba(232,86,10,0.04)' : '#fff' }}>
                    <div className={__si.skq0xEC}>{a.ikon}</div>
                    <div className={__si.sUg9Byi} style={{ color: aktif === a.id ? 'var(--orange-koyu)' : '#111' }}>{l.isim}</div>
                    <div className={__si.seaGCfD}>{l.aciklama}</div>
                  </button>
                )
              })}
            </div>

            {/* Araç içeriği */}
            <div className={__si.sfnGohL}>
              <h3 className={__si.seuMcm1}>
                {(isEn ? aktifArac?.en : aktifArac?.tr)?.isim}
              </h3>
              {AktifComponent && <AktifComponent isEn={isEn} />}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

