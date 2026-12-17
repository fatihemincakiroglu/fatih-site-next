import HerTeldenYasal, { Bolum, H2, P, Ayrac, Mail, Link, YT_SARTLAR, G_GIZLILIK, G_IZINLER, GIZLILIK_URL, SARTLAR_URL } from '../components/HerTeldenYasal'

export default function Page() {
  return (
    <HerTeldenYasal
      title="Her Telden TV Yayın Kullanım Şartları"
      description="Her Telden TV kanalının kendi videolarını YouTube API Hizmetleri ile yayınlayan Her Telden TV Yayın uygulamasının kullanım şartları."
      path={SARTLAR_URL}
    >
      <Bolum id="tr" lang="tr" baslik="Kullanım Şartları - “Her Telden TV Yayın”"
        tarih={<>Son güncelleme: 18 Aralık 2026 · Fatih Emin Çakıroğlu - <Mail /></>}>
        <H2>1. Hizmet</H2>
        <P>“Her Telden TV Yayın”, Her Telden TV kanalının kendi videolarını YouTube API Hizmetleri ve diğer platform API'leri üzerinden yayınlamak ve istatistiklerini raporlamak için kullanılan, ücretsiz ve ticari olmayan bir yayın otomasyonu aracıdır.</P>

        <H2>2. YouTube Şartları</H2>
        <P>Uygulamayı kullanan herkes <Link href={YT_SARTLAR}>YouTube Hizmet Şartları</Link>'na bağlı olmayı kabul eder. Google'ın veri işleme uygulamaları için <Link href={G_GIZLILIK}>Google Gizlilik Politikası</Link> geçerlidir.</P>

        <H2>3. Kullanım kuralları</H2>
        <P>Uygulama yalnızca yetkili kanal sahibinin kendi içerikleri için kullanılabilir. Telif hakkı ihlali içeren, yanıltıcı veya YouTube Topluluk Kurallarına aykırı içerik yayınlanamaz. Platform sınırları (kota, günlük paylaşım sayısı) aşılmaz.</P>

        <H2>4. Sorumluluk</H2>
        <P>Uygulama “olduğu gibi” sunulur. Platform kesintilerinden veya API değişikliklerinden doğan aksaklıklardan geliştirici sorumlu tutulamaz.</P>

        <H2>5. Erişimin sona erdirilmesi</H2>
        <P>Kanal sahibi erişimi <Link href={G_IZINLER}>Google güvenlik ayarlarından</Link> dilediği zaman kaldırabilir. Ayrıntılar için <Link href={GIZLILIK_URL}>Gizlilik Politikası</Link>'na bakınız.</P>

        <H2>6. İletişim</H2>
        <P>Fatih Emin Çakıroğlu - <Mail /></P>
      </Bolum>

      <Ayrac />

      <Bolum id="en" lang="en" baslik="Terms of Service - “Her Telden TV Yayın”"
        tarih={<>Last updated: December 18, 2026 · Fatih Emin Çakıroğlu - <Mail /></>}>
        <H2>1. Service</H2>
        <P>“Her Telden TV Yayın” is a free, non-commercial publishing automation tool used to publish the Her Telden TV channel's own videos via YouTube API Services and other platform APIs and to report their statistics.</P>

        <H2>2. YouTube Terms</H2>
        <P>By using the App you agree to be bound by the <Link href={YT_SARTLAR}>YouTube Terms of Service</Link>. The <Link href={G_GIZLILIK}>Google Privacy Policy</Link> applies to Google's data practices.</P>

        <H2>3. Acceptable use</H2>
        <P>The App may be used only by the authorized channel owner for their own content. Infringing, misleading or Community-Guidelines-violating content must not be published. Platform limits (quota, daily posting caps) are respected.</P>

        <H2>4. Liability</H2>
        <P>The App is provided “as is”. The developer is not liable for outages or issues caused by platform or API changes.</P>

        <H2>5. Termination</H2>
        <P>The channel owner may revoke access at any time via <Link href={G_IZINLER}>Google security settings</Link>. See the <Link href={`${GIZLILIK_URL}#en`}>Privacy Policy</Link> for details.</P>

        <H2>6. Contact</H2>
        <P>Fatih Emin Çakıroğlu - <Mail /></P>
      </Bolum>
    </HerTeldenYasal>
  )
}
