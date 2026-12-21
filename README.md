# Cep TV

C Browser / iPhone için sade, bağımlılıksız M3U web oynatıcısı. GitHub Pages üzerinde çalışır. Yerleşik HTML video oynatma kullanır; iPhone HLS (.m3u8) yayınları hedeflenmiştir. Gerçek C Browser / CarPlay uyumluluğu araçta test edilmelidir.

## GitHub Pages yayını

1. GitHub hesabında `cep-tv` isimli yeni bir **Public** depo oluştur. Ücretsiz GitHub Pages için public depo kullanılır.
2. Bu klasördeki `index.html`, `style.css`, `parser.js`, `app.js`, `.nojekyll` ve README.md dosyalarını deponun köküne yükle. ZIP dosyasını değil, içindeki dosyaları yükle.
3. Depoda **Settings → Pages → Build and deployment → Deploy from a branch** seç.
4. **main**, **/(root)** seçip **Save** düğmesine bas.
5. Yayın tamamlanınca Pages bölümündeki bağlantıyı C Browser'da aç: `https://KULLANICI_ADIN.github.io/cep-tv/`.
6. M3U dosyanı iPhone Dosyalar'a kaydet. Sitede **M3U seç** ile seç; ardından bir kanala dokun.

M3U dosyanı, özel kanal adreslerini veya parolanı GitHub'a yükleme. Depo yalnızca oynatıcı kodunu içerir. Site herkese açık olabilir; ziyaretçinin seçtiği liste GitHub'a gönderilmez.

## Veri ve uyumluluk

- Seçilen dosya yalnızca bellekte ayrıştırılır. Yenilemede kapanır; localStorage, çerez, analiz, dış betik ve proxy kullanılmaz.
- Kanal logoları indirilmez; bir kanal seçilmeden yayın isteği gönderilmez.
- Oynatma sırasında yayın sunucusu IP adresini ve yayın URL'sindeki hesap bilgilerini alır. Tarayıcının kendi veri davranışı bu uygulamanın kontrolü dışındadır.
- Yalnızca HTTPS medya adreslerine izin verilir; HTTP adresleri otomatik değiştirilmez. HTTPS yayınlarının alt parçaları da HTTPS olmalıdır.
- Liste dosyası kullanmak CORS gerektiren liste indirmesini ortadan kaldırır; video erişim/biçim sınırlarını ortadan kaldırmaz. GitHub Pages proxy veya video dönüştürücü değildir.
- Doğrudan MPEG-TS ve özel HTTP başlıkları isteyen yayınlar için uygun değildir. Sağlayıcıdan HTTPS HLS iste.
- Sabit dosya boyutu sınırı yoktur; kullanılabilir telefon belleği sınırdır. Kanal sonuçları 100'er gösterilir.
- CarPlay sistem kısıtlarını aşma işlevi içermez. Video yalnızca park hâlinde kullanılmalıdır.

## Kontrol

Önce C Browser içinde, ardından park hâlinde CarPlay'de dene. Liste seçme, arama, kategori, oynatma, tam ekran ve temizleme adımlarını kontrol et. Telefonda oynayıp araçta oynamıyorsa sınırlama araç/C Browser tarafında olabilir.

GitHub belgeleri: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
