import HerTeldenYasal, { Bolum, H2, P, Ul, Ayrac, Mail, Link, YT_SARTLAR, G_GIZLILIK, G_IZINLER, GIZLILIK_URL } from '../components/HerTeldenYasal'

export default function Page() {
  return (
    <HerTeldenYasal
      title="Her Telden TV Yayın Gizlilik Politikası"
      description="Her Telden TV Yayın uygulamasının YouTube API Hizmetleri ile hangi verilere eriştiğini, nasıl kullandığını, sakladığını ve sildiğini açıklayan gizlilik politikası."
      path={GIZLILIK_URL}
    >
      <Bolum id="tr" lang="tr" baslik="Gizlilik Politikası - “Her Telden TV Yayın” uygulaması"
        tarih={<>Son güncelleme: 18 Aralık 2026 · İletişim: Fatih Emin Çakıroğlu - <Mail /> - https://fatihemincakiroglu.com</>}>
        <H2>1. Bu politika neyi kapsar?</H2>
        <P>“Her Telden TV Yayın” (bundan sonra “Uygulama”), Fatih Emin Çakıroğlu tarafından geliştirilen ve yalnızca kendi içerik kanallarımız olan <strong>Her Telden TV</strong> (YouTube: @her-telden-tv) hesaplarında video yayınlamak ve kanal istatistiklerini raporlamak için kullanılan bir yayın otomasyonu aracıdır. Uygulama YouTube API Hizmetlerini (YouTube API Services) kullanır. Bu politika, Uygulamanın hangi verilere eriştiğini, bunları nasıl kullandığını, sakladığını ve sildiğini açıklar.</P>

        <H2>2. YouTube API Hizmetleri ve Google</H2>
        <P>Uygulamayı kullanan kişi, <Link href={YT_SARTLAR}>YouTube Hizmet Şartları</Link>'nı kabul etmiş sayılır. Google'ın verileri nasıl işlediği <Link href={G_GIZLILIK}>Google Gizlilik Politikası</Link>'nda açıklanmıştır. Uygulama YouTube API Hizmetleri aracılığıyla eriştiği verileri yalnızca bu politikada açıklanan amaçlarla kullanır.</P>

        <H2>3. Erişilen ve toplanan veriler</H2>
        <Ul>
          <li><strong>Google OAuth yetkilendirme bilgisi</strong> (erişim ve yenileme anahtarı): kanal sahibi Google hesabıyla oturum açıp izin verdiğinde oluşur.</li>
          <li><strong>Kanal bilgileri:</strong> kanal adı, kanal kimliği, abone sayısı, toplam izlenme ve video sayısı.</li>
          <li><strong>Video bilgileri:</strong> kendi kanalımıza yüklediğimiz videoların başlığı, açıklaması, gizlilik durumu, yayın tarihi, süresi, izlenme, beğeni ve yorum sayıları.</li>
          <li>Kendi oluşturduğumuz video dosyaları ve bunların başlık/açıklama metinleri.</li>
        </Ul>
        <P>Uygulama; izleyicilerin, aboneler ya da yorum yapan kişilerin kişisel bilgilerini (ad, e-posta, yorum içeriği vb.) <strong>toplamaz ve saklamaz</strong>. Çerez kullanmaz, reklam veya analiz amaçlı takip yapmaz.</P>

        <H2>4. Verilerin kullanım amacı</H2>
        <Ul>
          <li>Kendi kanalımıza video yüklemek, başlık/açıklama/etiket bilgilerini girmek ve videoları planlanan zamanda yayına almak,</li>
          <li>Oynatma listeleri ve kanal açıklamasını güncellemek,</li>
          <li>Kanal ve video istatistiklerinden yalnızca kanal sahibine gönderilen günlük bir performans raporu hazırlamak.</li>
        </Ul>
        <P>Veriler satılmaz, kiralanmaz, reklam amaçlı kullanılmaz ve üçüncü kişilerle paylaşılmaz.</P>

        <H2>5. Saklama, güvenlik ve silme</H2>
        <Ul>
          <li>OAuth anahtarları yalnızca şifrelenmiş olarak (Fernet/AES) ve erişimi kısıtlı özel bir depoda saklanır; düz metin olarak hiçbir yere yazılmaz.</li>
          <li>YouTube API Hizmetlerinden alınan istatistik verileri raporlama için en fazla 30 gün saklanır; daha eski kayıtlar otomatik olarak silinir.</li>
          <li>Kanal sahibi Uygulamanın erişimini dilediği zaman <Link href={G_IZINLER}>Google hesabı güvenlik ayarları</Link> (Üçüncü taraf erişimi) sayfasından kaldırabilir. Erişim kaldırıldığında saklanan anahtarlar geçersiz olur ve ilgili veriler 7 gün içinde silinir. Silme talepleri için <Mail /> adresine yazabilirsiniz.</li>
        </Ul>

        <H2>6. Diğer platformlar</H2>
        <P>Uygulama aynı içerikleri kendi Facebook sayfamızda da yayınlar; bu işlemler ilgili platformların kendi gizlilik politikalarına tabidir.</P>

        <H2>7. Değişiklikler ve iletişim</H2>
        <P>Bu politika güncellendiğinde bu sayfadaki “Son güncelleme” tarihi değişir. Sorularınız için: Fatih Emin Çakıroğlu - <Mail />.</P>
      </Bolum>

      <Ayrac />

      <Bolum id="en" lang="en" baslik="Privacy Policy - “Her Telden TV Yayın” application"
        tarih={<>Last updated: December 18, 2026 · Contact: Fatih Emin Çakıroğlu - <Mail /> - https://fatihemincakiroglu.com</>}>
        <H2>1. Scope</H2>
        <P>“Her Telden TV Yayın” (the “App”) is a publishing automation tool developed by Fatih Emin Çakıroğlu and used only to publish videos to, and report statistics for, our own content channel <strong>Her Telden TV</strong> (YouTube: @her-telden-tv). The App uses YouTube API Services. This policy explains what data the App accesses, how it is used, stored and deleted.</P>

        <H2>2. YouTube API Services and Google</H2>
        <P>By using the App you agree to be bound by the <Link href={YT_SARTLAR}>YouTube Terms of Service</Link>. How Google handles data is described in the <Link href={G_GIZLILIK}>Google Privacy Policy</Link>. Data obtained through YouTube API Services is used only for the purposes described here.</P>

        <H2>3. Data accessed and collected</H2>
        <Ul>
          <li><strong>Google OAuth authorization data</strong> (access and refresh token), created when the channel owner signs in with Google and grants consent.</li>
          <li><strong>Channel data:</strong> channel name, channel ID, subscriber count, total views and video count.</li>
          <li><strong>Video data</strong> for videos on our own channel: title, description, privacy status, publish date, duration, view, like and comment counts.</li>
          <li>Our own video files and their titles/descriptions.</li>
        </Ul>
        <P>The App does <strong>not</strong> collect or store personal information of viewers, subscribers or commenters. It uses no cookies and performs no advertising or analytics tracking.</P>

        <H2>4. How data is used</H2>
        <Ul>
          <li>Uploading videos to our own channel, setting title/description/tags and publishing them at the planned time;</li>
          <li>Updating playlists and the channel description;</li>
          <li>Producing a daily performance report that is sent only to the channel owner.</li>
        </Ul>
        <P>Data is never sold, rented, used for advertising or shared with third parties.</P>

        <H2>5. Storage, security and deletion</H2>
        <Ul>
          <li>OAuth tokens are stored only in encrypted form (Fernet/AES) in a private, access-restricted repository; they are never written in plain text.</li>
          <li>Statistics obtained from YouTube API Services are kept for reporting for at most 30 days; older records are deleted automatically.</li>
          <li>The channel owner can revoke the App's access at any time via the <Link href={G_IZINLER}>Google security settings page</Link> (third-party access). After revocation the stored tokens stop working and related data is deleted within 7 days. Deletion requests: <Mail />.</li>
        </Ul>

        <H2>6. Other platforms</H2>
        <P>The App also publishes the same content to our own Facebook Page; those actions are subject to that platform's own privacy policy.</P>

        <H2>7. Changes and contact</H2>
        <P>When this policy changes, the “Last updated” date above is updated. Questions: Fatih Emin Çakıroğlu - <Mail />.</P>
      </Bolum>
    </HerTeldenYasal>
  )
}
