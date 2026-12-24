import type { ChangelogEntry } from "./changelog.js";

export const trEntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "Çalışma alanı incelemesi, plan onayı, denetim günlüğü ve günlük kurtarma daha güvenli: Git diff komutları depo hooks, fsmonitor ve textconv yardımcılarını yok sayar, Plan/Goal onayı sahibi oturumun iznini izler, kimlik bilgisi anahtar adları denetim yazılmadan önce maskelenir ve yırtılmış günlük kuyrukları artık mesaj güncellemelerini bozmaz.",
      "Windows araçları daha sadık: PowerShell işlem hattı nesneleri yerel stderr ve çıkış kodlarını korurken konsol biçimlendirmesini kullanır ve Read/Edit BOM'lu UTF-16 LE/BE dosyalarını özgün kodlama ve bayt düzeninde tutar.",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "Tuval proje listesi ve düzenleyici başlıkları artık pencere başlık çubuğu şeridini ayırıyor ve dar genişliklerde satıra sarılıyor; başlık, JSON içe aktar, Çalışma tezgâhını aç ve Yeni video tamamen görünür kalıyor.",
      "Çıktısı olan görsel düğümler artık önizleme iletişim kutusundan türetmeye ek olarak denetçide de Görselden videoya düğümü eylemini sunuyor.",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "Yeni sonsuz medya tuvali: kütüphanedeki görselleri ve videoları görsel bir panoya yerleştirin, istemleri metin notlarında yazın, referans görselleri ile videonun ilk/son karelerini bağlayın ve her render'ı kütüphane referansı olarak tutun.",
      "Çoklu seçim ve seçim çerçevesi, hizalama/dağıtma ve yapışma kılavuzları, katlanıp birlikte taşınabilen başlıklı grup çerçeveleri, metin notları, boyutlandırma tutamaçları, klavyeyle kaydırma, düğüm arama, bul ve değiştir ve yeniden açıldıktan sonra da kalan tek adımlı geri al/yinele ile panoyu düzenleyin.",
      "Doğrudan tuval düğümlerinde üretin ve seçimleri mevcut workbench hizmeti üzerinden sıraya koyun; ilerleme, yeniden deneme, duraklat/devam et, durdur, hata durdur ve yeniden açıldığında duraklatılmış olarak geri yüklenen bekleyen işlerle.",
      "Çıktıları sayfalama içeren daha büyük bir önizlemede açın/kaydedin/klasörde gösterin/yolu kopyalayın, görsel boyutları ve video süresi, düğüm başlığıyla adlandırılan toplu dışa aktarma ve tüm panolar için JSON içe aktarma, birleştirme ve dışa aktarma sunun.",
      "Tuval belgeleri iyimser revision denetimiyle host-core schema v31'de saklanır; kütüphanede olmayan dosyalar yer tutucuya döner, geri alma geçmişi ve bekleyen kuyruklar tuval başına saklanır ve 500 düğümlü yol tekrarlanan doğrusal aramaları ortadan kaldırır.",
      "Windows SSH ana makineleri, uygulama çalıştırılabilir dosyasının çalıştırdığı bir askpass yardımcısıyla parolayla oturum açabilir; sır yalnızca kısa ömürlü bir 0600 dosyasında tutulur ve SSH komut satırında hiç görünmez.",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "Connections içindeki Host metrik satırı bağlantı açıkken artık her on saniyede bir yenilenir; sıra, bekleyen onaylar ve RSS bağlantı anında donmaz.",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "Host genelinde uzaktan acil durdurma: uzak veri dizininde `remote-control.disabled` oluşturmak sıradaki turları iptal eder, etkin bağlantıları keser ve yeni bağlantıları reddeder; çalışan turlar ve yerel oturumlar devam eder. Yeniden açmak için dosyayı silin.",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "Connections kartı eşleştirilmiş Host'un operasyon anlık görüntüsünü (istemciler, oturumlar, sıradaki turlar, bekleyen onaylar, RSS) gösterir ve bağlantı düşünce temizler.",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "Eklenti ayrıntıları imzalı bir katalog sürümünü Signed rozetiyle işaretler ve ana makinenin imzayı kurulumdan önce doğruladığını açıklar.",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "Market paketleri Ed25519 yayıncı imzası taşıyabilir. Ana makine indirmeden önce doğrular ve ilk imzalı kurulumda yayıncı anahtarını sabitler; sonraki anahtar değişimi veya imzasız güncelleme reddedilir. Schema değişmedi.",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "Uzak izin üst sınırları artık araç kapısında uygulanıyor: kalıcı tur etkin modu dondurur ve daha geniş bir değer yürütmeyi asla genişletemez. Schema v30.",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "Uzun bir oturumda mesaj silme işlemi host-core içinde kalır; kalan transkript 64 MiB'lık ana makine istek sınırına takılmaz.",
      "Proje satırı menüsü yerleşmeden önce kendi yüksekliğini ölçer; son öğe pencerenin içinde kalır.",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Android APK derlemeleri önce Maven Central aynalarını dener; paylaşılan CI runner HTTP 429 yüzünden APK'yı kaybetmez.",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "Eklenti host süreçleri artık Node izin modelinde çalışır: doğrudan dosya yazma, alt süreçler, worker'lar ve yerel eklentiler reddedilir; yetenekler host broker üzerinden gelir.",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code ve OpenCode artık yanıtlarını akıtıyor, kayıtlı oturumu sürdürüyor ve giriş/çıkış/önbellek kullanımını transcript'e yazıyor.",
      "OpenCode artık gerçek part metnini ve step_finish token alanlarını okuyor.",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code ve OpenCode artık Codex gibi birinci sınıf worktree oturumları olarak çalışır; transcript, arama, dışa aktarma ve Stop ortaktır.",
      "Codex yanıtları tur çalışırken transcript’e akar ve adaptör desteklenmeyen CLI sürümlerini reddeder.",
      "Worktree değişiklikleri commit olmadan projeye uygulanabilir; çakışmalar dosyaları adlandırır ve checkout’u düzeltmeye hazır bırakır.",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "Codex artık birinci sınıf bir oturum çalışma zamanı: worktree’de Codex görevi oluşturun, thread’i yeniden başlatmalar arasında koruyun ve her turun iki tarafını normal transcript’te görün. Şema v29.",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "Worktree’lerdeki Codex inceleme konuşmaları artık pencere kapandıktan ve uygulama yeniden başladıktan sonra da korunur ve temizlenebilir. Ana transcript’ten ayrı kalır.",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "Worktree’lerdeki Codex incelemesi artık aynı thread’de ek soruları destekler. Konuşma pencerede kalır ve kaydedilmez.",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "Worktree incelemesi checkout’ta tek seferlik, salt okunur bir Codex geçişi çalıştırabilir. Dosyaları düzenleyemez ve sonuç pencerede kalır.",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "Worktree penceresi squash’a ek olarak normal bir `--no-ff` birleştirme commit’i oluşturabilir; çakışmalar yine proje commit’inden önce iptal edilir.",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "Ayarlar, kurulu Claude Code, Codex ve OpenCode çalıştırılabilirlerini yalnızca sürüm handshake’i ile algılar; prompt veya araç yolu etkin değildir.",
      "Yetim worktree meta verileri açıkça unutulabilir; işlem dizin silmez ve checkout yolu yeniden görünürse reddeder.",
      "Worktree temel dalı origin/develop gibi uzak izleme referansı olabilir; merge ön koşulu gerçek dal adını karşılaştırır.",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "Her proje yalıtılmış görevler için yerel bir temel dal seçebilir; boş alan mevcut dalı kullanır ve olmayan dal oturum yazılmadan reddedilir.",
      "Yalıtılmış oturumlar telefon listesinde ve çekmecesinde worktree dalıyla işaretlenir; birleştirme veya bırakma kontrolü eklenmez.",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "Kopyalanan `.env` ve `.env.local` dosyaları artık worktree hariç tutma listesine ekleniyor; checkpoint ve squash merge bunları commit edemiyor. Gerçek Electron E2E, dosyanın checkout’a ulaşıp birleştirme commit’ine girmediğini doğruluyor.",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "Worktree penceresinden istendiğinde `.env` ve `.env.local` dosyalarını yalıtılmış görev checkout’una kopyalar. Sabit liste sembolik bağlantıları reddeder, dosyaları 256 KB ile sınırlar ve mevcut dosyanın üzerine yazmaz.",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "Worktree status, diff, merge, discard ve prepare artık host RPC handler'a ulaşıyor; bu düzeltmeden önce worktree oluşturulduktan sonra UI method not found yanıtı alıyordu.",
      "Gerçek bir Electron worktree E2E'si: yalıtılmış oturum oluştur, diff'i göster, birleştir ve checkout’un kaldırıldığını doğrula.",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "Otomatik worktree hazırlığı artık Node, Cargo ve Go ile sınırlı; Python kurulumları manuel checkout yolunda kalır, böylece tek tıkla işlem build backend kodunu çalıştırmaz.",
      "Bir proje git dalı yüklenene kadar yalıtılmış worktree varsayılanını açamaz; zaten açık olan projeler yine de kapatabilir.",
      "Worktree inceleme iletişim kutusu artık her zaman host varsayılanını kullanmak yerine isteğe bağlı bir squash commit mesajı kabul ediyor.",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "Yeni görevler yalıtılmış bir git worktree içinde çalışabilir: diff'i inceleyin, checkout’u açın, bağımlılıkları yükleyin ve tek bir squash commit olarak birleştirin ya da worktree'yi atın.",
      "Bir proje yeni görevleri için yalıtılmış worktree'yi varsayılan yapabilir; yalıtılmış oturumlar kenar çubuğunda ve hover kartında işaretlenir.",
      "Yeni bir checkout, sabit bir lockfile listesinden bağımlılıkları Node yaşam döngüsü betikleri kapalı olarak yükleyebilir; desteklenmeyen proje türleri manuel kalır.",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "Bağlantı uyarısı artık gerçek iç boşluğa sahip: simge, metin ve eylem düğmesi kenarlara yapışmıyor.",
      "Yerleşik tema şeridi artık kaydırma çubuğunu gizlemek yerine alt satıra geçiyor; tüm temalar ekranda kalıyor ve dar pencerelerde de son öğe tıklanabiliyor.",
      "Beş yeni yerleşik palet — Sea Salt, Celadon, Graphite, Dusk ve Indigo — tema ızgarasını on iki öğeye çıkarıyor ve satırın boş tarafını dolduruyor.",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "Beceri kitaplığı artık her kullanımı sayıyor ve bir beceriyi dosyalarını taşımadan arşivleyebiliyor, kilitleyebiliyor ve sabitleyebiliyor. Kilit içerik düzenlemesini engeller, arşiv beceriyi etkin katalogdan çıkarır, sabitleme ise listenin başında tutar.",
      "Her beceri düzenlemesi önceki belgeyi saklar. Yeni tek adımlı geri alma onu geri yükler; Ayarlar menüsü bu eylemleri bir arada sunar.",
      "Beceri paketlerini içe aktarmak daha güvenli: oluşturma, düzenleme, içe aktarma ve paket kaynak yazma gömülü kimlik bilgilerini reddeder; JavaScript/TypeScript kaynakları kabul edilmeden önce yerel yürütme, dinamik yükleme ve `process.env` için taranır.",
      "SQLite yazmaları artık sınırlı bir bütçeyle bekliyor; büyük geri doldurmalar yeniden başlatmadan sonra kaldıkları yerden devam ediyor, baştan başlamıyor.",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "Kendini tekrar etmeye başlayan bir yanıt artık tekrarın olduğu yerde duruyor. Döngüye girmeyen kısım konuşma dökümünde kalıyor ve tur, çıktı bütçesini sonuna kadar tüketmek yerine yeniden denenebilir bir hatayla bitiyor.",
      "Bash çıktı önizlemeleri artık uzun bir sonucun hem başını hem de sonunu koruyor. Kesme yalnızca geçerli UTF-8 sınırlarında yapılıyor ve işaret, kesilen bir satırın içinde kaç bayt kaybolduğunu belirtiyor; böylece sondaki bir doğrulama sonucu ya da hata işareti, hiçbir şey atlanmadığı söylenirken kaybolmuyor.",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "Telefonun bilgi sayfası yine tek bir güncelleme girdisi gösteriyor. Masaüstü satırı orada da çiziliyordu, oysa electron-updater orada yok; yalnızca bu paketin güncelleme kuramadığını söyleyebiliyordu.",
      "Telefon güncellemesi artık dokunmadan önce indiriliyor: daha yeni bir sürüm bulununca APK önbelleğe iniyor, kurulum yalnızca tamamlanmış dosyayı sistem yükleyicisine veriyor.",
      "Başarısız indirme artık aktarım hatasını yazmıyor. \"download-failed:timeout\", satırın ulaşılamayan sürüm sayfası için zaten kullandığı cümleye dönüştü.",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
    "\u0130ki kanal daha: Yuanbao ve Raft \u2014 ikisi de iki y\u00f6nl\u00fc. Otuz \u00fc\u00e7 aday\u0131n yirmi yedisi art\u0131k \u00e7al\u0131\u015f\u0131yor.",
    "Yuanbao WebSocket \u00fczerinden protobuf konu\u015fur: tek ba\u011flant\u0131, imzal\u0131 el s\u0131k\u0131\u015fma, her \u00e7er\u00e7eve i\u00e7in onay ve d\u00f6ng\u00fc g\u00f6nderme taraf\u0131n\u0131n yan\u0131nda Host'ta \u00e7al\u0131\u015f\u0131r; b\u00f6ylece protokol bir kez yaz\u0131l\u0131r.",
    "Raft yoklayan oland\u0131r: Host s\u0131n\u0131rl\u0131 bir gelen kutusu partisi \u00e7eker, buldu\u011funa yan\u0131t verir ve imleci ancak teslimden sonra i\u015fler. G\u00f6nderimleri teslim defterinin d\u0131\u015f\u0131ndaki tek kanald\u0131r, \u00e7\u00fcnk\u00fc servis g\u00f6nderme i\u00e7in HTTP yolu yay\u0131mlam\u0131yor.",
    "T\u00fcm pencereyi d\u00fc\u015f\u00fcrebilecek bir ba\u015flang\u0131\u00e7 hatas\u0131 giderildi: Main, paketleyicinin par\u00e7a ba\u015f\u0131na shim'ine g\u00fcvenmek yerine kendi dizinini hesapl\u0131yor.",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "İki kanal daha: Mac üzerinden iMessage için BlueBubbles ve kendi çalıştırdığınız servis üzerinden SimpleX — hem alıyor hem gönderiyor.",
      "BlueBubbles, iMessage istemcilerinin zaten kullandığı köprüdür: sunucu Mesajlar'a giriş yapmış bir Mac'te çalışır ve bu makine onun istemcisidir. Bir yanıt köprünün kendi yankısı olarak tanınır ve komut olarak geri okunmaz.",
      "SimpleX, iki yönde de yalnızca WebSocket konuşan ilk kanaldır: kimlik servise ait olduğu için genel URL ve saklanacak kimlik bilgisi yoktur.",
      "Ayarlar şartnamesinin mesajlaşma bölümü artık neyin çıktığını söylüyor: 25 kanal, ortak alıcının imza şemaları ve koşullu gönderimler (WeChat'in 48 saati, QQ'nun aylık kotası, WhatsApp'ın önce-yaz kuralı, Graph'ın yenilenen saati).",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "On yeni kanal — Feishu, WeCom uygulamaları, LINE, Twilio SMS, Google Chat, Microsoft Teams, WhatsApp Cloud, WeChat resmî hesapları, QQ botları ve Microsoft Graph — hem alıyor hem gönderiyor.",
      "Bunların hepsini tek bir ortak geri çağrı alıcısı taşır: platform yalnızca imza kontrolünü ve projeksiyonunu verir, böylece yeniden oynatma penceresi, kalıcı tekilleştirme ve gövde sınırı on kez değil bir kez yazılır.",
      "Microsoft Graph aboneliği kendini yeniler — bir saat yaşar, bu yüzden beşte dördünde uzatılır ve platform yok olduğunu söylerse yeniden oluşturulur.",
      "Platform listesindeki her ad artık gerçekte ne yaptığını söylüyor: çalışan kanallar yapılandırılabiliyor, çalışmayanlar neyin eksik olduğunu yazıyor.",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "Telefonda bir konuşma açıldığında üstünde konuşma listesi kalmıyor; konuşma listeyi örtüyor, daha derin bir ekranın yapması gerektiği gibi.",
      "Telefon görünümü markdown render ediyor; başlıklar, listeler, kod ve alıntılar ham diyez ve ters tırnak yerine biçimli metin olarak okunuyor.",
      "Her konuşma telefonda yeniden adlandırılabilir veya silinebilir; ikisi de bilgisayarda session/rename ve session/delete ile çalışır, ardından liste yeniden yüklenir.",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "Telefonda uzun bir konuşma açılırken artık tüm geçmiş yerine son 200 mesaj isteniyor; HTTP katmanı sorgu parametrelerini sonunda işleme aktarıyor.",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "İki eşleştirme satırı yeniden tek satırda: alan ve belirteç kalan genişliği alıyor, düğme satır sonunda kendi genişliğini koruyor ve uzun belirteç bölünmüş parçalar yerine üç noktayla bitiyor.",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "Telefondan yeni bir konuşma başlatılabiliyor: bilgisayarın konuşma ekranında, oturumu o bilgisayarın varsayılan modelleriyle orada açan bir Yeni düğmesi var.",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "Eşleştirme satırları alt alta: cihaz adı alanının kendi çerçevesi var ve alan olduğu anlaşılıyor; düğmeler satırın sonunda duruyor, içine sıkıştırılmıyor.",
      "Eşleştirme kodu 132px — ekranın yanındaki telefondan taranabiliyor ve çevresindeki ayarları sıkıştırmıyor.",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "Telefon artık kendini güncelliyor. Ayarlar sürüm sayfasına en yeni derlemeyi soruyor, varsa APK'yı indirip sistem kurucusunu açıyor.",
      "Uzak erişim düğmeleri etiketlerini tek satırda tutuyor; dar kontrol sütunu etiketi harf harf kırıyordu.",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "Soru sormak için duran bir tur artık telefonda da soruyor: kart yalnızca o bilgisayarın gerçekten kabul ettiği kararları gösteriyor ve yanıt doğrudan süren tura dönüyor.",
      "Yanıt bittiğinde tek blok halinde gelmek yerine yazılırken görünüyor, çünkü telefon yalnızca oturmuş geçmişi değil host'un canlı öğelerini okuyor.",
      "Araç çıktısı, aracın adını taşıyan sakin bir satır oldu; host'un sistem mesajları konuşma metnine karışmadan bilgisayarda kalıyor.",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "Telefonun uzak sayfası artık tek uzun sütun değil, üç ekran: bilgisayarlar, o bilgisayarın konuşmaları ve tek bir konuşma. Geri bir üst seviyeye çıkar, dışarı çıkmaz.",
      "Eşleştirme, bilgisayarın kopyaladığı bağlantıyı alır: tek yapıştırma adresi ve anahtarı birlikte taşır, taranan kod aynı dokunuşta eşleşir, elle yazma bir anahtar ötede durur.",
      "Binlerce konuşması olan bir bilgisayar artık tüm satırları birden yerleştirmiyor: telefon listenin başını gösterir, sen yazarken süzer ve kaydırdıkça uzar.",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "Uzak erişim, bilgisayar yeniden başlatıldığında açık kalır. Açtığın dinleyici başlangıçta geri gelir ve ağ henüz hazır değilken yeniden dener; telefonun kimsenin yanıt vermediği bir bağlantı noktasını çalmasına kalmaz.",
      "Telefonun uzak erişim sayfası yeniden yapıldı. Bir bilgisayar tek bir karttır; açıldığında o bilgisayarın konuşmalarını listeler, açılan konuşma geçmişi gösterir ve orada konuşmaya devam etmeni sağlar.",
      "Ulaşılamayan bir bilgisayar artık soket katmanının bağlantı noktaları ve milisaniyeleri yerine neyi kontrol etmen gerektiğini söyler.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "Tema merkezi artık bir galeri: her tema, gerçekten boyadığı yüzeyin üzerinde görünüyor ve seçicinin arkasında düz bir görsel yerine canlı duvar kâğıdı çalışıyor. Düzenleme, içe aktarma ve silme ait oldukları kartın üzerinde duruyor; bir temayı hatırlamak için adını ezberlemek gerekmiyor.",
      "Canlı duvar kâğıdı projesi bir sahne ya da bir web sayfası olabilir ve doğrudan tema arka planına dönüşür — bir klasörden, bir ZIP'ten ya da pencereye sürükleyerek. Önizlemesi olmayan projeler için içe aktarmada bir kare yakalanıyor, böylece her kart ileride boyayacağı yüzeyi gösteriyor.",
      "Uygulamayla birlikte 5 seçkin duvar kâğıdı geliyor; yaratıcılarının adları hemen yanlarında.",
      "Telefon uygulaması uzun bir yanıtı başka uygulamaya geçtiğinizde kaybetmek yerine arka planda bitiriyor; zamanlanmış görev de dakikalar sonra değil, saatinde açılıyor.",
      "Android'de ilk açılış üç ekranda kendini anlatıyor: bildirimler, görev çalışırken uyanık kalma ve kesin zamanlama. Her ekran sistemin o anda neye izin verdiğini gösteriyor ve hepsi atlanabiliyor.",
      "千凝 (tilki) görünümü kaldırıldı.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "Giden maskeleme, varsayılan olarak kapalı. Açıkken bir API anahtarı, bağlantı dizesi veya kimlik numarası taşıyacak istek, modele bunun yerine türü belirli bir yer tutucuyla ulaşır; telefon numarası ise aynı biçimde başka bir numara olarak ulaşır — modelin tepki vereceği bir şey yoktur ve gerçek değer yanıt okunmadan önce geri konur. Başarısız bir yeniden yazma, isteği maskelenmemiş hâlde göndermek yerine isteği başarısız kılar.",
      "Anahtarın altındaki satır kaç değerin saklandığını gösterir ve bunları temizlemeye izin verir. Temizleme anında etkilidir, geri alınamaz ve hâlihazırda bir yedek değer gösteren iletileri yeniden yazmaz.",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "Mesajlaşmaya başka bir sohbet adaptörü olmayan üç yeni giriş geldi. Signal, kimin konuşabileceği kuralının taşıyıcıya değil ürüne ait olduğu şifreli bir kanal bağlar. Yerel mesajlaşma uç noktası, kimliğin tamamı olan bir token kabul eder; böylece sohbet istemcisi olmayan otomasyon da oturum açabilir. Paylaşılan gelen webhook, desteklenen her platforma genel bir adres verir — `/webhooks/<platform>` — zaman damgası ve teslim kimliğiyle imzalanır ve tur başlamadan yanıtlanır, böylece yavaş bir yanıt mesaj kaybetmez.",
      "Satır içi görselleştirmeler: ajan sınırlı bir HTML, SVG, JSON, CSV veya metin çıktısını konuşma geçmişinde kart olarak bırakabilir. Varsayılan olarak kapalıdır ve önizleme betiksiz, uygulamaya erişimi olmayan bir korumalı alanda çalışır. İkinci anahtar çıktının kendi betiklerine izin verir — yine opak kaynak, yine ağ yok — ve 'Görsel olarak kaydet', bitmiş bir yanıtı modelden yeniden yazmasını istemeden çıktıya dönüştürür.",
      "Yetenekler artık yalnızca duyurulmuyor, teslim ediliyor. Katalog gruplanmış, her açıklama 120 karakterlik bütçeye sığıyor ve temkinli bir sözlüksel eşleşme ilk mesajla en fazla bir gövdeyi önceden yükleyebiliyor. Üyelerinin tamamı yapılandırılmamış bir model gerektiren grup listeden tamamen çıkıyor ve `pnpm skills:usage` yerel yükleme sayılarını okur; bu da bir sonraki budama turunu kanıt sorusuna çevirir.",
      "Bir tur ancak iptal kabul edildiğinde iptal edilir. Hata veren, zaman aşımına uğrayan veya reddedilen bir iptal, iş sürerken turu 'durdu' diye kapatıyordu; artık kapanış yanıtı izler ve başarısız istek kendi hata koduyla biter. Çalışma zamanının tanımadığı bir oturumu iptal etmek, hiçbir şey yapmadan başarı bildirmez.",
      "Barındırılan web araması yeniden 1.4.0 çekirdeğinde çalışıyor. pi-ai 1.4.0 sağlayıcının sunucu aracını kaldırdı; çalışma zamanı adaptörü yamalamak yerine arama bloklarını, yeniden oynatmayı ve adaptör bağlamasını genel kancalarla geri getiriyor. Aynı yükseltme, Responses akışının terminal olayından sonra kopmasını ve oturum geri yüklenirken modeller arası düşünmenin katlanmasını da düzeltiyor.",
      "Küçük düzeltmeler. Çıkış sorusu uygulamaya ait ve artık tepsi üzerinden de soruluyor. Kendi OpenAI uyumlu uç nokta, hiç beyan etmediği `reasoning_effort` değerini artık almıyor.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-10-19",
    highlights: [
    "Dokuz mesajlaşma kanalı artık uygulamayı gerçek servislere bağlıyor ve bunu iki yönde yapıyor: Telegram, Slack, Discord, Mattermost, Matrix, IRC, Home Assistant, ntfy ve e-posta bir turun yanıtını dışarı gönderip sonraki mesajı geri alıyor; ürünün gerçekten konuştuğu bir taşıma üzerinden, yalnızca özet bilen bir webhook üzerinden değil. Bir kimlik bilgisi hiçbir zaman saklanan kaydın parçası olmuyor: kendi referansı altında hostun gizli deposuna yazılıyor ve bir kanalı kapatmak yapılandırmasını silerken token'ı olduğu yerde bırakıyor. Sayfa, ürün kataloğunun kapsadığı otuz üç platformun tamamını listeliyor; bu sürümün henüz çalıştıramadığı yirmi dört tanesi ne tür bir işin eksik olduğunu söylüyor — dışarı giden kalıcı bir bağlantı, herkese açık bir callback adresi, bir yoklama ya da yerel köprü, sohbet kanalı olmayan bir taşıma veya platform onayı —, çünkü sebebi olmayan 'desteklenmiyor' kullanıcının üzerine gidebileceği bir olgu değil.",
    "Uygulamanın içinde artık seksen üç yerleşik beceri geliyor, önceden üçtü. Uygulama bunları elle tutulan bir liste yerine kaynak dizininden keşfediyor, yani kurulu olan beceri sunulan beceridir. Ürünün gerçekten kullanıldığı işleri kapsıyorlar — birinin size verdiği belgeler, görüntü ve ses, bir sistemi okuyup neden bozulduğunu bulmak ve kendi yazmadığınız bir ürünü sürdürmek — ve her biri, kaynağı belirtilmemiş ödünç metin yerine CI'da denetlenen bir kaynak notu taşıyor.",
    "Uzak bir oturum artık yerel bir oturum kadar eksiksiz. Terminali relay üzerinden taşınıyor, çalışma alanı dosyaların sahibi olan hostta çözülüyor ve bağlantı koptuktan sonra kendi kendine geri geliyor: izlenen oturumlar ve terminaller, masaüstünün hiç sahip olmadığı bir birikimi yeniden oynatmak yerine her akışın kendi tuttuğu imleçten yeniden abone oluyor. Masaüstü araçları da uzak bir oturuma aktarılıyor ve burada bilinçli bir ret var: çalışma alanına ya da dosya sistemine ihtiyaç duyan bir eklenti aracı reddediliyor, çünkü iki makine bunlardan hiçbirini paylaşmıyor; ret gerekçesi yutulmak yerine istemciye ulaşıyor. Başarısız bir araç başarısız bir araçtır, asla başarısız bir tur değil.",
    "Bir oturum üzerinde kimin işlem yapabileceği artık hostun uyguladığı bir olgu, çağıranın ileri sürebileceği bir rol değil. Oturumlar bir sahip taşıyor ve oturuma yönelen bir işlem, tüm çağıranların paylaştığı yolda bir kez kabul ediliyor: özne owner rolüne sahipse ya da o sahipse geçiyor; kayıtlı sahibi olmayan bir oturuma owner rolüyle ulaşılıyor, böylece var olan her oturum tam olarak eskisi gibi davranıyor. Yolda iki gerçek açık yeniden üretildi ve kapatıldı: tur ve onay işlemleri oturumlarını, herhangi bir id için durum uyduran bir bellek içi dizinden çözüyordu ve bir terminal yeniden bağlanması, terminalin ait olduğu oturuma karşı değil çağıranın adlandırdığı oturuma karşı yetkilendiriliyordu. Uzak protokole hiçbir işlem, parametre veya hata kodu eklenmedi ve kalan iki artık, kapatılmış gibi ima edilmek yerine kabul edilmiş olarak kayda geçti.",
    "Ayarlar aynı makineyi artık iki kez anlatmıyor. Bağlantılar ve Uzak Hostlar aynı konunun iki katmanıydı — aracın nerede çalışabileceği ve host çalışma zamanımızın orada çalışıp çalışmadığı —, bu yüzden artık makine başına tek kart var: tek ekleme akışı, neyi kaldırdığını söyleyen tek silme ve aynı satırda canlı bağlantı durumu. Bulut eşitleme silinmeden gezinmeden çıktı. Mesajlaşma sayfası kendi konusudur ve üç farklı nedenle başarısız olan üç şeyi ayrı ayrı bildirir — etkin, hâlâ kurulum gerekiyor, ağ geçidi çalışıyor —; her biri diğerlerinden çıkarılmak yerine saklanan durumdan türetilir ve bir kanalın, komşusunun döngüsü tesadüfen ayakta olduğu için sağlıklı görünmesini engelleyen tam olarak budur.",
    ],
  },
  {
    version: "0.20.0",
    date: "2026-10-10",
    highlights: [
    "Medya kitaplığı kaydı artık bir görselin hangi sağlayıcıdan çıktığını da yazıyor; yalnızca model adını değil. Aynı model adını birden fazla sağlayıcı sunabildiği için, yalnızca \"gpt-image-1\" yazan bir satır baktığınız görselin hangi abonelikten geldiğini söyleyemiyordu ve yeniden çalıştırmak tahmine kalıyordu. Sağlayıcı, isteğin kabul edildiği anda kaydediliyor — gerçekten bilindiği an da odur: reddedilen veya başarısız olan istek sağlayıcı kaydetmez, çünkü o noktada hiçbir sağlayıcı çözümlenmemiştir. Eski satırlar olduğu gibi kalır ve model adını tek başına gösterir, tıpkı eskiden olduğu gibi.",
    "Görsel satırları artık tam boy dosyayı çözmek yerine görselin küçük bir kopyasıyla başlıyor. Bu kopyanın görsel indiği anda yazılması geçmişi gezinmeyi ucuz tutuyor: satır birkaç megabaytlık bir dosya yerine 64 piksellik bir resim yüklüyor ve kitaplığı açmak artık her görseli tam boyutta çözmek anlamına gelmiyor. Kopyayı görseli yazan süreç yazıyor, kitaplık içinde onun yanına iniyor, onunla birlikte kaldırılıyor ve yalnızca süs: kopyası olmayan satır doğrudan görselin kendisine düşüyor.",
    "Klip satırları artık bir resim gösteriyor; o da klibin kendisinden alınıyor. Bitmiş bir klibin hiç resmi yoktu çünkü hiçbir şey diske bir kare koymuyordu — oysa uygulama onu oynatmak için çözebiliyor. Kare artık görsel tamamlandığında alınıyor ve kitaplık içinde klibin yanında saklanıyor; böylece geçmişe bakmak hiçbirini açmadan hangi klibin hangisi olduğunu söylüyor. Karesi olmayan klip, her zaman olduğu sade satırını korur — kırık görsel yok, yer tutucu yok.",
    ],
  },
  {
    version: "0.19.0",
    date: "2026-10-09",
    highlights: [
    "Bir konuşma istemi bir kez kaydedilip her yerde yeniden kullanılabilir. Her yeni konuşmada aynı persona'yı yeniden yazmak sürtünmeydi; bu yüzden istem düzenleyicisi artık kayıtlı istem rafı taşıyor: düzenlenen metne bir ad verip sonra raftan birini seçerek düzenleyiciyi doldurun — bulunduğunuz konuşmada ya da yeni bir konuşmada. Raf bilinçli olarak ikinci bir persona kapsamı değil: kaynak metni ana makinenin zaten kullandığı anahtar-değer deposunda tutar, bir kaydı uygulamak yalnızca iletişim kutusunun taslağını doldurur ve o taslağı sonra o konuşmanın kendi istemi olarak kaydedersiniz; hiçbir şey bir konuşmaya kendiliğinden uygulanmaz.",
    "Yeni bir kurulum, aydınlık bir masaüstünde karanlık açılmak yerine sistem temasını izler. Kayıtlı tercih yokken arayüz zaten işletim sistemini izliyordu, ancak ana makinenin varsayılan ayarlar nesnesi “dark” değerini veriyordu; bu yüzden geri dönüş hiç çalışmadı ve yeni kurulumun uyduğu şey karanlık oldu. Artık varsayılan “system” istiyor ve ilk kare karanlığı sabitlemek yerine sistemin kendi tercihini okuyor; böylece aydınlık bir masaüstü, hiçbir şey kaydedilmeden önce karanlık zemini bir an bile göstermiyor. Karanlık, arayüzün üzerine tasarlandığı palet olmayı sürdürüyor; temasını zaten kaydetmiş bir kurulum etkilenmiyor — varsayılanın anlamı budur.",
    "Medya kitaplığı yönetilebiliyor ve başarısız bir render artık nedenini söylüyor. Her geçmiş satırı kendi kaldırma denetimini taşıyor, liste başlığı temizle ve klasörü aç ile sınırın karşısında kaç kayıt tutulduğunu gösteriyor, her kaldırma iki kez onaylanıyor ve parası ödenmiş bir şeyi silmek yerine işletim sisteminin geri dönüşüm kutusuna gidiyor. Başarısız ya da iptal edilmiş bir çalıştırma hata kodunu kaydediyor ve boş satır yerine bir cümle olarak okunuyor, görsel satırları ilk başarılı çıktısının 32 piksel küçük resmiyle başlıyor ve hiçbir satır artık hiç yazılmamış bir dosyaya önizleme göstermiyor.",
    "Oluşturma taslağı sayfa değişimini ve yeniden başlatmayı atlatıyor. İstem ve parametreler kullanıcının emeğidir ve bir sayfa değişimi onları düşürdüğü için aynı sahneyi ikinci kez anlatmak uygulamanın seçtiği bir kayıptı: durum artık diğer saf arayüz durumlarının yanında yerel depoda tutuluyor, engellenmiş ya da bozulmuş bir kayıt sayfanın açılmasını engellemek yerine hiç taslak yokmuş gibi okunuyor ve iki yetenek ayrı taslaklar tutuyor; böylece sekme değiştirmek bir tarafın istemini diğerine taşımıyor.",
    "Tamamlanmış bir video, oluşturulduğu sayfada oynatılıyor. Arayüz bir dosya yolu okuyamaz; bu yüzden kitaplık ona sınırlandırılmış bir varlık şemasıyla sunuluyor: yalnızca kitaplık köküne göreli bir yol sınırı geçiyor, her istek parça parça çözülüyor ve birleştirmeden önce `.` ile `..` reddediliyor, dosya bulunduktan sonra gerçek yol yeniden denetleniyor; böylece kitaplık içine konan bir bağlantı dışarıyı işaret edemiyor ve ileri geri sarma çalışsın diye bayt aralıkları yanıtlanıyor. Tema ve eklenti varlıkları kendi şemalarını koruyor.",
    ],
  },
  {
    version: "0.18.1",
    date: "2026-10-08",
    highlights: [
    "Medya çalışma tezgâhı sayfası, depo modül bütçesi içinde kalması için sayfa ve oluşturduğu alt görünümlere bölündü. Görünüşünde ve davranışında değişiklik yok.",
    "Video üretimi ve medya çalışma tezgâhı şartnameleri artık Çince karşılıklarına sahip ve şartname dizininde listeleniyor; belge denetimi yeniden geçiyor.",
    "0.18.0 üzerine bir yama: önceki sürüm başarısız bir belge denetimi ve bütçeyi aşan bir sayfayla çıkmıştı. Kurulum dosyaları bu sürümden itibaren üretiliyor.",
    ],
  },
  {
    version: "0.18.0",
    date: "2026-10-08",
    highlights: [
      "Medya tezgâhı, bir sohbet açmadan tek sayfadan görsel ve video üretir: modeli seçin, en fazla dört sonuç isteyin ve çalıştırın.",
      "Çözünürlükte, hiç boyut göndermeyen akıllı bir seçenek var; böylece sağlayıcı seçtiğinizden büyük bir kademeyi faturalandıramaz. En-boy oranı ile çözünürlük birbirinden bağımsızdır ve her biri sağlayıcının varsayılanına dönebilir.",
      "Tamamlanan her sonuç uygulamanın medya kitaplığına kaydedilir: geçmiş yeniden başlatmaya dayanır ve dosya size aittir — sonuçlarda önizleyin, Farklı kaydet… veya klasörde göster.",
      "Yerel, OpenAI uyumlu bir sunucu yerel olarak işaretlenir ve modelleri hem görsel hem video için sunulur. Video bir ilk ve bir son kare alır, en fazla dört klip, 15 saniye ve 4K'ya kadar çözünürlük.",
    ],
  },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "Mesaj kutusunun çağırabildiği her komut etiketleniyor, artık yalnızca beceriler değil. `/compact`, bir eklenti komutu veya bir uzantı komutu yazdığınızda taslakta düz metin, geçmişte ise etiketsiz bir chip kalıyordu; yani aracın gerçekten çalıştıracağı bir komut, kendi yazdığınız bir cümle gibi görünüyordu. Artık taslak tokenı, geçmiş chip'i ve `/` menü satırı aynı üç parçayı taşıyor — yerelleştirilmiş tür rozeti, komutun kendi başlığı ve tam `/name` — ve her tür kendi rengini alıyor; böylece uygulama komutu, eklenti komutu, uzantı komutu, beceri ve şablon bir bakışta ayırt ediliyor. Tek bir etiket tablosu üç yüzeyi de besliyor, dolayısıyla aynı komut iki farklı şekilde etiketlenemiyor.",
          "Yerleşik beceriler kendi adımızı taşıyor: `pi-desktop/imagegen` ve `pi-desktop/plugin-development` artık `qianning/imagegen` ve `qianning/plugin-development`. Bir becerinin id'si aynı zamanda eğik çizgi adı ve gönderilmiş turlarda saklanıyor; bu yüzden ikisi de çözülmeye devam ediyor — katalog yalnızca güncel olanı listeliyor, eski id bir arama takma adı olarak kalıyor ve yeniden adlandırmadan önce gönderilen bir tur da doğru etiketleniyor.",
          "Birinci taraf komutlar, ana makinenin İngilizce dizeleriyle değil arayüz diliyle adlandırılıyor: `/new`, `/compact`, `/agent-mode`, `/plan-mode` ve `/goal-mode` yerelleştirilmiş bir başlık gösteriyor ve kategorileri yerelleştirilmiş `Oturum` / `Session` olarak okunuyor. Yalnızca komut adını tekrarlayan bir başlık bir kez yazılıyor ve açılmış bir şablon gövdesi — metni eğik çizgi adı değil istem içeriği olduğu için — sıradan, satır kaydıran chip'ini koruyor.",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "Cümlenin ortasında çağrılan bir beceri de beceridir. `继续/qn-novel-write` — eğik çizgiden önce boşluk yok — sıradan metin gibi görünüyordu, komut menüsü hiç açılmıyordu ve tur düz yazı olarak gidiyordu; çünkü menü, taslak ve gönderim anındaki çözümleme neyin komut sayıldığına kendi başına karar veriyordu. Artık bu soruyu her yerde tek bir kural yanıtlıyor: taslakta herhangi bir yerdeki eğik çizgi komuttur, Çince ve tam genişlikte noktalama önündeki sözcüğü bitirir, bir URL (`https://…`), bir Windows sürücü yolu ve bir `@path` sıradan metin olarak kalır ve daha uzun bir beceri adı daha kısa bir öneki yine yener. Çağrılan beceri taslakta kendi simgesi olarak çizilir — yerelleştirilmiş rozet, beceri başlığı, tam `/ad` — ve tur gönderildikten sonra geçmişte de aynı şekilde etiketlenir.",
          "Uygulamadan çıkmak ve bir pencere kapatılırken sorulan soru artık ürünle hiç benzemeyen yerel bir ileti kutusu açmıyor. Her iki soru da artık açık pencereye soruluyor ve ürünün kendi iletişim yüzeyiyle çiziliyor — yuvarlak kart, marka renginde onay düğmesi, güvenli varsayılan olarak iptal — görünür bir pencere yanıt veremediğinde yerel iletişim kutusu yedek olarak kalıyor: pencere yok, içerik yok edilmiş, otomatik bir sonda, gizlenmiş veya simge durumuna küçültülmüş pencere, başarısız gönderim ya da yirmi saniyelik sessizlik; o anda uygulama içi kart geri çekiliyor, böylece devralınmış bir soru boş bir tıklamayla yanıtlanamıyor. Bir isteği yalnızca ana pencere sonuçlandırabilir, dolayısıyla eski bir yanıt uygulamayı kapatamaz.",
          "Seri bir işin yalnızca bir parçasını devreden oturum artık kendini beklemede tutmuyor. Bekleme zaten engelleyici değildi, ama aracı engelleyiciymiş gibi davranıyordu: devredilen iş rapor verene kadar duruyordu, bu yüzden uzun süren bir alt aracı takılmış bir oturum gibi görünüyordu. Devretme kuralları artık isteğin geri kalanını ilerletmeye devam etmesini, yalnızca sonraki adımı gerçekten o rapora bağlıysa beklemesini ve bir alt aracıyı beklemek yerine görev listesinden kontrol etmesini şart koşuyor.",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "Windows'ta geliştirme çalıştırması artık kurulu uygulamanın kimliği yerine kendi uygulama kimliğini kullanıyor; böylece bir kaynak kopyası kurulu `QianNing Agent` uygulamasının görev çubuğu düğmesini ve simgesini artık devralamıyor.",
          "Bakım sürümü: çalışma alanı test çalıştırıcısı ilk hatada durmak yerine tüm paketlerin test paketlerini çalıştırıp bütün hataları bildiriyor; süreç yaşam döngüsü ve akış denetim noktası test paketleri de sabit bir süre yerine gerçek durumu bekliyor, böylece yüklü bir makine olmayan hataları bildirmiyor.",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "Ürün, her dilde ve bölgede `QianNing Agent` adını taşır. `千凝`, takma adı `QianNing` olan geliştiricinin kendisidir; aynı zamanda adını koruyan iki özelliğin adıdır: masaüstü arkadaşı `千凝狐` / `QianNing Fox` ve varsayılan tema `千凝主题`.",
          "Yerleşik istem artık aracıyı kendi bilgisayarınızda çalışan genel amaçlı bir aracı olarak tanıtıyor — dosya okuma ve yazma, komut çalıştırma, sayfa getirme, belge ve verilerle çalışma — kodlama aracısı olarak değil ve asla başka bir uygulamanın içinde yaşayan bir şey olarak değil.",
          "Yerleşik istemin başına yeni bir `## Scope` bölümü eklendi; böylece aracı kapsamını programlamaya daraltmıyor. `## Following the codebase` yalnızca iş gerçekten bir kod tabanını kapsadığında geçerli.",
          "`## Verification` gerçek olanı istiyor — çalıştır, yazdığını aç, sonucu geri oku — bir derlemeyi ya da testi kabul edilebilir tek kanıt saymak yerine.",
          "README dosyaları ve Çince belgeler ürünü tutarlı biçimde `QianNing Agent` olarak adlandırıyor; yerleşik istemin bölüm listesi de altıdan yediye düzeltildi.",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "Yerleşik sistem istemi artık düz bir kural bloğu yerine altı adlandırılmış bölüme ayrılıyor — çalışma anlaşması, ton ve biçim, kod tabanını izleme, araç kullanımı, güvenlik ve doğrulama: yanıtlar sonuçla başlıyor, kod başvuruları `path/to/file.ts:42` biçiminde okunuyor ve ajan bir diff'ten başarı çıkarmak yerine gerçek bir komutla doğrulamaya yönlendiriliyor.",
          "Her oturum ürün kimliğini taşıyor, yerleşik persona da özel persona da olsa: ajan Çince yazarken 千凝 adını kullanıyor ve Latin adını asla harf çevirisiyle yazmıyor; kod, tanımlayıcılar, yorumlar ve commit mesajları İngilizce kalıyor.",
          "Ana bilgisayarın kendi yetenek araçları artık modele ulaşıyor: `Computer` ve `Connection` her istemden önce ana bilgisayarın kataloğundan yansıtılıyor, böylece Ayarlar'daki anahtar bir sonraki oturum yerine bir sonraki mesajda geçerli oluyor; Plan ve Goal kiplerinde bu araçlar salt okunur kalıyor.",
          "Ayarlar'daki Bağlantılar kartı, doğrudan Bağlantılar sayfasına atlayan bir hedef satırı kazandı ve ajan erişimi anahtarı artık gerçekten denetlediği şeyin adını taşıyor.",
          "Proje kökünde gezinme Windows'ta yeniden çalışıyor: kapsama denetimi `/` ayırıcısını sabit kodladığı için her alt dizini reddediyordu, artık platformun kendi ayırıcı ve büyük/küçük harf kurallarını izliyor.",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "Kaydedilen SSH hedefleri artık gerçek bir düzenleyiciye sahip: sayfa yeniden kayıyor, iletişim kutusu opak ve üç erişim yolu — sistem ssh yapılandırması, kimlik dosyası veya kayıtlı parola — yan yana sunuluyor.",
          "Kimlik dosyası yerel bir iletişim kutusuyla seçilir ve düzenleyici yalnızca adını gösterir: kayıtlı yol ekranda asla görünmez ve anahtar içeren bir değer kaydedilmeden önce reddedilir.",
          "Bağlantı varsayılanları, ana bilgisayarın kendi sınırlarıyla önceden doldurulur (60.000 ms zaman aşımı, 256 KiB çıktı, 64 KiB akış); boşaltılan bir alan, kaydetmeyi başarısızlığa uğratmak yerine varsayılana döner.",
          "Delegasyon yüzünü gösteriyor: Task satırı geçen süreyi işaretler ve üzerinde çalıştığı modeli adlandırır; bestecinin üzerindeki bir şerit hâlâ çalışan her alt ajanı listeler — bir satıra tıklamak kartına atlar.",
          "Alt ajanlar hâlâ çalışırken üst ajanın turu sona erdiğinde, tamamlanan raporlar otomatik teslim edilir ve ajan devam eder (resume-after-idle).",
        ],
      },
  {
    version: "0.16.2",
    date: "2026-10-05",
    highlights: [
      "Kayıtlı SSH hedefleri: uygulamayı bir ana makineye yöneltin, ona herhangi bir şey gönderilmeden önce ana makine anahtarını görün ve aracının orada komut çalıştırmasına izin verin — aracı asla bir bağlantı oluşturamaz veya genişletemez ve çalıştırdığı her komut bir denetim kaydına yazılır.",
      "Masaüstü denetimi kapalı olarak gelir: ekranı okuma ve imleci hareket ettirme, siz bunları Ayarlar'da açana kadar kullanılamaz ve platform bunları reddettiğinde her biri kendi hata kodunu bildirir.",
      "Kullanım görünümü harcamalarınızı projeye göre, takvim dönemine göre ve sırada ne beklendiğine göre okur, ve bir ayın bütçesi artık aynı panodan sınırlandırılabilir.",
      "MCP üzerinden yüklenen araçlar artık çalışmadan önce onay ister, tıpkı shell ve dosya araçlarının zaten yaptığı gibi.",
      "Sohbet geçmişinde, akış halinde gelen bir yanıt artık oluşturulurken yerleşimi kaydırmaz, yeniden gönderilen veya düzenlenen bir istem iki kez görünmek yerine ekranda zaten var olanla eşleşir, ve bir oturumun kopyaları tek bir girdide birleşir.",
    ],
  },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "Bir düğmeden açılan menüler ve seçiciler artık o düğmeden büyüyor: ayar menüleri, projeler ve eklentiler menüleri ile yazım alanının model ve akıl yürütme seçicileri, ekranın neresinde olursa olsun onları açan denetimin en yakın köşesinden ölçeklenerek beliriyor.",
      "Bir dokunma artık üzerinde asılı kalan bir vurgu bırakmıyor; kompakt denetimler basılıyken hafifçe çöküyor ve bırakıldığında yumuşakça geri dönüyor.",
      "Sisteminiz azaltılmış hareket istiyorsa uygulama buna artık her yerde uyuyor: kalan döngü animasyonları — maskotun parıltısı, ses kaydı noktası ve çemberi, bir uyarı yanıp sönmesi, yeniden yükleme çemberleri ve meşgul anahtarı — her karede yeniden çizmek yerine duruyor.",
      "İlk kurulum listesinin bir adımı artık tikini küçük bir hale ile yerine oturtuyor ve tamamlanan liste yok olmak yerine solarak çekiliyor.",
      "Koyu temada, yazım alanının mod etiketi artık yanındaki simge düğmesinden bir ton daha koyu görünmüyor.",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "Açık temada devre dışı gönder düğmesi artık devre dışı olduğu anlaşılıyor — önceden etkin düğmeyle birebir aynı görünüyordu, bu yüzden bir mesajın gönderilip gönderilemeyeceği bilinemiyordu.",
      "Giriş kutusu, içine yazarken artık yükseliyor ve gölgesini derinleştiriyor; hem açık hem koyu temada geçerli. Bu odak durumu daha önce ekrana hiç yansımıyordu.",
      "Giriş kutusundaki mod çipi ve araç çubuğu simgeleri üzerine gelindiğinde parlıyor; her iki temada da geçerli ve artık hareketsiz renkte kalmıyor.",
      "Kullanım grafikleri her seriye kendi rengini, göstergeye de o dönemin toplamını ve payını veriyor; böylece giriş, çıkış ve önbellek çizgi kalınlığıyla değil, renkle bir bakışta ayırt ediliyor.",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "Kullanım sayfasındaki Bugün görünümü artık tek bir nokta yerine günü saat saat gösteriyor: etkin saatleriniz boyunca bir eğri, eksen değerleri, tepe işareti ve imleci izleyen bir okuma, ayrıca her dönemin kesin sayıları.",
      "Bir dönemde çizilecek tek bir dilim varsa, boş bir çerçevede tek nokta yerine o dönemin bileşimi gösteriliyor: giriş, çıkış, önbellek yazma ve önbellek okuma, her biri sayısı ve payıyla.",
      "Modelin çıktı sınırı akıl yürütmeyle dolduğu için duran bir yanıt artık bunu söylüyor ve o sınıra işaret ediyor; sonucu değiştiremeyecek bir yeniden deneme önermiyor.",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "macOS derlemeleri yeniden güncelleme denetleyebiliyor: sürüm artık her Mac'te electron-updater'ın istediği tek `latest-mac.yml` dosyasını içeriyor; önceki sürümlerde bu dosya yoktu.",
      "Hâlâ 0.15.14'te olan bir Mac bu sürümü bir kez elle kurmalı; sonrasında güncellemeler Windows ve Linux'ta olduğu gibi uygulama içinde gelir.",
      "Ayarlar'daki güncelleme notu artık yalnızca geliştirme derlemelerinde görünüyor ve yayımlanmış uygulamanın güncellemeleri kapattığı izlenimi yerine denetlenecek bir şey olmadığını açıklıyor.",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "Kurulumlu sürümlerde yazılım güncellemesi yeniden çalışıyor: uygulama arka planda bu deponun GitHub Releases akışını denetler, yeni sürümü indirir ve yeniden başlatınca kurar.",
      "Taşınabilir, ZIP ve deb kurulumları yalnızca bildirip sürüm sayfasını açar; Ayarlar'daki güncelleme yöntemi indirip kurma ile yalnızca denetleme arasında seçim yapar.",
    ],
  },

  {
    "version": "0.15.13",
    "date": "2026-10-03",
    "highlights": [
      "«Bağlantıyı test et» artık gerçek bir turun kullandığı rotayı yoklar; model listesi yüklenen ama sohbet istekleri reddedilen bir sağlayıcı artık yeşil görünmez.",
      "Sağlayıcının önündeki bir CDN veya WAF kendi engelleme sayfasıyla yanıt verdiğinde, API anahtarını suçlamak yerine bir kenar engellemesi bildirilir.",
    ],
  },

  {
    version: "0.15.12",
    date: "2026-10-02",
    highlights: [
      "Başarısız olan veya durdurulan tur, akışa girmiş metni, akıl yürütmeyi ve araç adımlarını artık korur; boş görünmek yerine açık kalır ve başlığı kesildi olarak okunur.",
      "Yeniden deneme durumu, bekleme sırasında kalan süreyi gösterir; bekleme bitince \"0 sn içinde\" yerine denemenin sürdüğünü bildirir.",
    ],
  },

  {
    "version": "0.15.11",
    "date": "2026-10-02",
    "highlights": [
      "Kendi mesajlarınızdaki bağlantılar artık seçilip kopyalanabiliyor.",
      "Pencere 800×560'a kadar küçültülebilir ve yüksek görüntü ölçeklemesinde bile her zaman ekranınıza sığacak şekilde sınırlanır.",
      "Sohbet dökümündeki dosya yolları artık tam olarak çözümleniyor ve eksik bir Read/Write/Edit hedefi net bir \"dosya bulunamadı\" hatası bildiriyor.",
    ],
  },

  {
    "version": "0.15.10",
    "date": "2026-09-28",
    "highlights": [
      "Eklenti pazarı artık eklentileri alfabetik sıra yerine rastgele sırada gösteriyor.",
      "Yazı alanındaki model seçimi artık favoriler, son kullanılanlar, yetenek filtreleri ve sağlayıcılar arası aramayla iki bölmeli bir tarayıcı.",
      "Herhangi bir taslağı hızlı istem olarak kaydedin, yazı alanının üstünden tek tıkla yeniden ekleyin ve istem kitaplığınızı paylaşmak için dışa veya içe aktarın.",
      "Uzun bir sohbeti özetleyip ondan yeni bir sohbet başlatın — özet, gözden geçirmeniz için yeni yazı alanına önceden doldurulur ve bir proje sohbetinin özeti o projenin içinde kalır.",
    ],
  },

  {
    "version": "0.15.9",
    "date": "2026-09-27",
    "highlights": [
      "macOS DMG ve ZIP paketlerindeki eski ilk açılış yardım dosyalarını kaldırır.",
    ],
  },

  {
    "version": "0.15.6",
    "date": "2026-09-23",
    "highlights": [
      "Kayıtlı bağlantı ayarlarını değiştirmeden mevcut DeepSeek, xAI ve OpenAI hizmetlerinde yerel aramayı etkinleştirin.",
      "OpenAI ve ChatGPT/Codex model kataloglarında GPT-6 Astra, Sol ve Luna desteği eklenir.",
    ],
  },

  {
    "version": "0.15.5",
    "date": "2026-09-23",
    "highlights": [
      "OpenAI ve ChatGPT/Codex model kataloglarında GPT-6 Astra, Sol ve Luna desteği eklenir.",
    ],
  },

  {
    "version": "0.15.2",
    "date": "2026-09-21",
    "highlights": [
      "Sohbette görsel oluşturun ve düzenleyin; tek bir görsel modeli ve yerleşik imagegen becerisiyle toplu üretim yapın.",
      "Araç etkinlikleri konuşma genişliğini izler ve uzun etkinlik etiketleri düzgünce sığdırılır.",
      "Oturum değiştirdikten sonra yapıştırma tamamlansa bile yapıştırılan dosya ekleri korunur.",
      "Sağlayıcıları düzenlerken seçili varsayılan model korunur; model kaldırılırsa güvenli bir yedek kullanılır.",
      "İç içe düşünme ve araç etkinliği bölümlerini okumak, gezinmek ve kurtarmak kolaylaşır.",
      "Composer düzenleri, akıl yürütme kontrolleri ve çalışma alanı tema tutarlılığı iyileştirilir.",
      "Ayarlara, ağ ve geçici sağlayıcı hatalarını başarılı olana kadar yeniden deneyen isteğe bağlı bir anahtar ekler.",
    ],
  },

  {
    "version": "0.15.1",
    "date": "2026-09-19",
    "highlights": [
      "Ayarlar'dan SSH ile uzak ana bilgisayarları eşleyin ve yönetin; parola girişi, kurulum ve açılışta yeniden bağlanma dahildir.",
      "Yapay zeka ayar kartından istem geliştirmeyi (şablon, model ve akıl yürütme) yapılandırın.",
      "Seçili modelleri sürükleyerek yeniden sıralayın; sağlayıcıya düşünme düzeyi göndermeyen bir atlama düzeyi ekleyin.",
      "Kenar çubuğunu boyutlandırın veya daraltın; çift tıklayınca kenar çubuğu veya panel varsayılan genişliğine döner.",
      "Projeleri gruplu bir arşiv ve denetçiyle yönetin; her türü kendi çalışma tezgahından içe aktarın.",
      "Diğer ajan araçlarındaki skill ve MCP sunucularını tarayıp toplu içe aktarın.",
      "macOS menü çubuğu eklentisi yerel bir durum öğesinde kalır; tepside sınırlı oturum kısayolları vardır.",
      "Resmi macOS derlemeleri imzalanır, noter onaylanır ve uygulama içi güncellemeyi destekler.",
      "İmzalı macOS DMG iki simgeyle kurulur; imzasız açılış notu yalnızca ZIP'te kalır.",
      "Review yalnızca siz isteyince açılır; oturum açınca en son tura iner.",
      "Takılı bir gönderim kuyruğunu kurtarır ve sahte steering kökenlerini yok sayar.",
    ],
  },

  {
    "version": "0.15.0",
    "date": "2026-09-17",
    "highlights": [
      "Kuyruktaki istemleri yeniden sıralayın, düzenleyin, kilitleyin ve bir sonrakinin hemen çalışması için öne alın.",
      "Proje oluşturma iletişim kutusundan bir git deposunu klonlayın.",
      "Sohbet sütunu içinde konuşma içerik genişliğini sürükleyin.",
      "Skill pazarı kurulum hataları ölü bir düğme yerine yeniden deneme gösterir.",
      "Eklentinin bildirdiği sağlayıcılar yerel satır olarak görünür; API anahtarları ve güvenilir özel ajanlar dahildir.",
      "Eklentiler gerçek zamanlı bağlantı, genel kısayol, yetenek izinleri ve yedekli resmi kanal kullanabilir.",
      "Eklentiler tema değişkenleri, tema varlıkları ve saydam yüzen bir widget kaydedebilir.",
      "Bir projeyi sahip olduğu oturumlarla birlikte, ikinci bir onaydan sonra siler.",
      "Alt ajanlara sıralı bir model geri dönüş listesi verir; bitmiş bir alt ajan aynı Task kartından sürdürülür; gelen yerleşikler Ayarlar'dan açılıp kapatılır.",
      "Araç satırlarındaki dosya başvuruları doğru görünümü açar; ayrıntıları açmak okuma konumunu korur; Plan vurgusu opaktır.",
    ],
  },

  {
    "version": "0.14.9",
    "date": "2026-09-17",
    "highlights": [
      "Kuyruktaki istemleri yeniden sıralayın, düzenleyin, kilitleyin ve bir sonrakinin hemen çalışması için öne alın.",
      "Proje oluşturma iletişim kutusundan bir git deposunu klonlayın.",
      "Sohbet sütunu içinde konuşma içerik genişliğini sürükleyin.",
      "Skill pazarı kurulum hataları ölü bir düğme yerine yeniden deneme gösterir.",
      "Eklentinin bildirdiği sağlayıcılar yerel satır olarak görünür; API anahtarları ve güvenilir özel ajanlar dahildir.",
      "Eklentiler gerçek zamanlı bağlantı, genel kısayol, yetenek izinleri ve yedekli resmi kanal kullanabilir.",
      "Eklentiler tema değişkenleri, tema varlıkları ve saydam yüzen bir widget kaydedebilir.",
      "Bir projeyi sahip olduğu oturumlarla birlikte, ikinci bir onaydan sonra siler.",
      "Alt ajanlara sıralı bir model geri dönüş listesi verir; gelen yerleşik ajanlar Ayarlar'dan açılıp kapatılır.",
      "Araç satırlarındaki dosya başvuruları doğru görünümü açar; ayrıntıları açmak okuma konumunu korur; Plan vurgusu opaktır.",
    ],
  },


  {
    "version": "0.14.8",
    "date": "2026-09-14",
    "highlights": [
      "MCP pazarında resmi kayıttan ve kullanıcı tanımlı kaynaklardan MCP sunucularını tarayıp yükleyin.",
      "Skill pazarında seçilmiş ve GitHub kaynaklarından skill tarayıp yükleyin; kurulum herkese açık HTTPS ve boyut sınırlarıyla yapılır.",
      "Dosya görünümünü birlikte gelen File Manager eklentisi olarak sunar; paketlenmiş bir eklenti pazar güncellemesini koruyabilir.",
      "Çalışma paneli önizleme modu ekler, sohbet sütununun tabanını 450px'e yükseltir ve üç sütunlu düzende MainChat'i öne alır.",
      "Bağımsız oturumları keşfeder, host'a ait işbirliği iletileri gönderir ve işbirliği bağlantılarını açar.",
      "Alt ajanlar ebeveyn araçlarını devralabilir, Ayarlar'da birlikte gelen yerleşikler listelenir, bir UI tasarımcı yerleşiği eklenir ve oluşturma durumu ayrı gösterilir.",
      "Alt+Enter ile süren turu yönlendirin ve yapıştırılan metin dosyalarını düzenlemek için bestecide genişletin.",
      "Proje oluşturmayı yeniden tasarlar: çok klasörlü çalışma alanları, projeye ait bellek ve görsel bellek düzenleyici.",
      "İçe aktarılan pi paketlerinin bildirdiği bağımlılıkları ve skill'leri host güvenlik sınırının ardında yükler.",
      "Model bağlam penceresi ve en yüksek çıktı için hazır yongalar ekler, araç yongalarında Read satır aralıklarını gösterir ve başarısız sıkıştırmadan sonra bağlamı kurtarılabilir tutar.",
    ],
  },
  {
    "version": "0.14.6",
    "date": "2026-09-10",
    "highlights": [
      "Bu sürüm yerel verilerinizden eskiyse veya Apple Silicon üzerinde Intel sürümü çalışıyorsa sessizce başarısız olmak yerine uyarır.",
      "Yerel bir MCP masaüstü denetim düzlemi ekler; incelenmiş eklentiler masaüstünü yalnızca yerel onaydan sonra yönetir.",
      "Alt ajan ön ayar şablonları, sağlayıcıya bağlı model seçici ve yetkilendirme kartlarında etkin düşünme düzeyi ekler.",
      "Yapılandırılmış modellere takma ad verin, model kimliklerini kopyalayın ve modelin kendi API biçimini sağlayıcı geneli stile tercih edin.",
      "Edit aracındaki metin eşlemeyi satıra bağlı işlemlerle değiştirir ve hataya özel kurtarma rehberliği sunar.",
      "Sağlayıcıları görünür geri sayımla on kereye kadar yeniden dener ve yalnızca ilerleme içeren otonom turları kurtarır.",
      "macOS yükleyicisini yeniden tasarlar, Windows taşınabilir exe ve Linux RPM paketi ekler, GNOME tepsi ve dock simgelerini geri getirir.",
      "Kenar çubuğundan konuşma kimliklerini kopyalayın ve oturum klasörlerini açın; yalnızca simgeli eylemlerde yerelleştirilmiş ipuçları.",
      "Etkinlik satırında canlı süreç durumu ve sessiz aralıkları gösterir, görünüm alanına sabit bir çalışma paneli anahtarı ekler.",
      "Çalışma alanı yok sayma kurallarını uygular, kopuk sembolik bağlantıları çözer ve her yönlendirmede eklenti ağ çıkışını yeniden denetler.",
      "Proxy atlama kurallarına uyar, yapıştırılan özel kullanım glifleri korur ve dosya önizlemelerini düzenleyiciyi engellemeden yükler.",
    ],
  },
  {
    "version": "0.14.5",
    "date": "2026-09-09",
    "highlights": [
      "Her macOS DMG ve ZIP indirmesini yerel arm64 veya x64 mimarisiyle açıkça etiketleyin."
    ]
  },
  {
    "version": "0.14.4",
    "date": "2026-09-09",
    "highlights": [
      "Eklentiler için sınırlı büyük dosya aralığı okumaları ve gerçek sürükle-bırak hareketlerine bağlı dosya izinleri ekleyin.",
      "macOS imzalama ve noter onayını açıkça seçilebilir hale getirin ve güvenilir imzasız derlemeleri açma yönergeleri ekleyin."
    ]
  },
  {
    "version": "0.14.3",
    "date": "2026-09-09",
    "highlights": [
      "Intel macOS indirmelerini açıkça etiketleyerek yükleyici mimarisini anlaşılır hale getirin."
    ]
  },
  {
    "version": "0.14.2",
    "date": "2026-09-08",
    "highlights": [
      "Seçili modeli izleyen ve sıkıştırma yönergelerini gösteren bir bağlam kullanımı denetçisi ekleyin.",
      "Aranabilir seçim, toplu işlemler ve daha anlaşılır getirme hatalarıyla sağlayıcı ve model ayarlarını geliştirin.",
      "Oturum başlıklarını otomatik olarak özetleyin ve yeniden başlatmalar arasında korunan proje adlarına izin verin.",
      "Canlı durum, kompakt görev baloncukları, model kimliği ve en yeni çıktıya gitme özelliğiyle alt aracı panelini geliştirin.",
      "Etkileşimli sorular ve onaylar için yerel bildirimler gönderin; normal tamamlanmaları gelen kutusunun dışında tutun.",
      "Korece arayüz yerelleştirmesi ekleyin ve yerelleştirilmiş ayarları, pano geçmişini ve güvenli bağlantı işlemeyi geliştirin.",
    ]
  },
  {
    "version": "0.14.1",
    "date": "2026-09-08",
    "highlights": [
      "Delegasyon modeli yapılandırılmadığında alt aracıların üst modelden miras almasını sağlayın.",
      "Üst model kimliklerinin kullanılamayan delegasyon modelleri olarak yanlışlıkla reddedilmesini önleyin.",
    ]
  },
  {
    "version": "0.14.0",
    "date": "2026-09-08",
    "highlights": [
      "Doğrulama ve desteklenmeyen SOCKS4 kimlik bilgilerinin açıkça ele alınmasıyla, sağlayıcı başına giden HTTP proxy’lerini yapılandırın.",
      "CC Switch ve yerel aracı depolarından sağlayıcı profillerini ve model yapılandırmalarını içe aktarın.",
      "Özel sağlayıcı üst bilgileri ve User-Agent ayarları ekleyin; ayrıca MiniMax ön ayarı ve daha anlaşılır model getirme hataları kullanın.",
      "Birleşik seçiciden dosya ekleyin; oturum taslağı kopyalarını ve satır içi görüntü desteğini kullanın.",
      "Geleneksel Çince, Almanca, İspanyolca ve Fransızca arayüzlerin yanı sıra aranabilir görünüm ve sağlayıcı ayarları ekleyin.",
      "Okuma yazı boyutlarını, tipografiyi ve simgeleri tutarlı biçimde ayarlayın; yetkilendirme kartlarında seçili alt aracının modelini gösterin.",
    ]
  },
  {
    "version": "0.13.11",
    "date": "2026-09-07",
    "highlights": [
      "Eklentilerin modelleri listelemesine, oturum içi oturum bağlamını okumasına ve kimlik bilgileri almadan ana bilgisayarın sahip olduğu tamamlamaları talep etmesine izin verin."
    ]
  },
  {
    "version": "0.13.10",
    "date": "2026-09-07",
    "highlights": [
      "Yanlışlıkla veri kaybını önlemek için çıkmadan önce (Cmd+Q, tepsi veya menü) onaylayın."
    ]
  },
  {
    "version": "0.13.9",
    "date": "2026-09-06",
    "highlights": [
      "Sürüm altyapısı için sürüm artışı."
    ]
  },
  {
    "version": "0.13.8",
    "date": "2026-09-06",
    "highlights": [
      "Resimler de dahil olmak üzere proje dosyalarını arayın ve önizleyin, ardından bunları özel bir görüntüleyici sayfasından varsayılan uygulamayla açın.",
      "Çalışma paneli Tarayıcısını, diğer eklenti görünümleriyle aynı izolasyona sahip, paketlenmiş bir eklenti olarak çalıştırın.",
      "Enter'dan sonra @ dosya çiplerini tutun ve planlama sırasında mod çipine darbe verin.",
      "Sohbet, eklentiler ve önizlemelerden yalnızca http(ler) ve mailto bağlantılarını açın."
    ]
  },
  {
    "version": "0.13.7",
    "date": "2026-09-06",
    "highlights": [
      "Yalnızca kullanıcı mesajlarını göstermek yerine, yeniden başlatma sonrasında tamamlanmış AI yanıtlarını koruyun.",
      "Siz onları durdurana veya üst öğe onları durdurana kadar arka plan alt aracılarını çalışır durumda tutun.",
      "Aracının altı saate kadar bir Bash zaman aşımı seçmesine izin verin, böylece uzun işler 60 saniyede sonlandırılmaz."
    ]
  },
  {
    "version": "0.13.6",
    "date": "2026-09-06",
    "highlights": [
      "Yapıştırılan dosya kullanıcı iletilerinin boyutunu, ileti dizisi boyunca uzatmak yerine içeriğine uygun şekilde tutun."
    ]
  },
  {
    "version": "0.13.5",
    "date": "2026-09-06",
    "highlights": [
      "A2A aracısını ve eşler arası konuşma araçlarını kaldırın.",
      "A2A'nın kaldırılmasından sonra bozulan aracı çalışma zamanı testlerini düzeltin."
    ]
  },
  {
    "version": "0.13.4",
    "date": "2026-09-05",
    "highlights": [
      "Ayarlar → Genel'e Türkçe ve aranabilir bir dil seçici ekleyin.",
      "Temayı, eklenti temaları da dahil olmak üzere dil gibi aranabilir bir seçici haline getirin.",
      "Ekleme sağlayıcısı Hizmet listesini düzleştirin, Xiaomi, Zhipu ve Z.AI'yi ekleyin ve Hizmeti aranabilir hale getirin.",
      "Ayarlar → Sürüm ve işletim sistemi bilgilerinin önceden doldurulmuş olduğundan sorunu bildirin.",
      "Canlı transkript birleştiğinde akıştaki konuşmanın kronolojik sıraya göre değişmesini sağlayın."
    ]
  },
  {
    "version": "0.13.3",
    "date": "2026-09-05",
    "highlights": [
      "Önceki transkripti ekranda tutmadan Yeni Görevi hemen boş bir hedefe açın.",
      "Doldurulmuş bir Okuma penceresini tamamlanmış olarak değerlendirin ve kesilmiş çipi gerçek kesmeler için saklayın.",
      "Eski bir arşivi geri yüklemek yerine, yeniden oluşturulan varyantlar arasında geçiş yaparken daha sonraki konuşmaları koruyun."
    ]
  },
  {
    "version": "0.13.2",
    "date": "2026-09-05",
    "highlights": [
      "Giriş yeniden bağlandığında veya pencere gizlendiğinde, dosya çipleri de dahil olmak üzere gönderilmemiş besteci taslaklarını saklayın.",
      "Her zaman en güçlü olanı kullanmak yerine, yeni oturumları model bağlamanın varsayılan düşünme düzeyinde başlatın.",
      "Yukarı kaydırdıktan sonra en yeniye atlama kontrolüyle, genişletilmiş alt aracı çalıştırmalarını en son çıktıya kaydırılmış halde tutun.",
      "Bir dönüş yapılırken bir seviyeyi sabitlerken düşünme seviyesi menüsünü kullanılabilir durumda tutun.",
      "Ekleme sağlayıcı alanlarının tamamen görünür olmasını ve dar bir pencerede odaklanmasını sağlayın.",
      "Pencerenin artık opak bir panel olarak yanıp sönmemesi için macOS başlangıç ​​ekranını kenar çubuğu camıyla eşleştirin."
    ]
  },
  {
    "version": "0.13.1",
    "date": "2026-09-05",
    "highlights": [
      "Atomik eklenti çiplerini besteci giriş satırına üç satırlık varsayılan yükseklikle ekleyin.",
      "Kontrol noktası akışı yanıtları verir, böylece transkripti yeniden yazmadan bırakılma, sepet kaybı ve Durma durumlarında hayatta kalırlar.",
      "Başarılı tamamlamaları bildirim gelen kutusunda gizleyin.",
      "Akış içi kenarlıkları ve bölücüleri kaldırın ve kaydırma çubuklarını yalnızca fareyle üzerine gelindiğinde veya kaydırma sırasında gösterin.",
      "Boş ana ekranda açık ve koyu GIF maskotlarını oynatın."
    ]
  },
  {
    "version": "0.13.0",
    "date": "2026-09-04",
    "highlights": [
      "Kenar çubuğu oturum satırlarına, çalışma alanını, şubeyi ve güncelleme zamanını gösteren zengin bir vurgulu kart ekleyin.",
      "Daha derin cam derinliği için macOS kenar çubuğunu pencere altı canlılık malzemesine değiştirin.",
      "Kenarlıksız bir cam kenar için macOS kenar çubuğu yerleştirme dikişini çıkarın.",
      "Boş ana ekranda temaya özel sekiz kareli el sallayan maskotları oynatın.",
      "İlk oluşturmada ileri referanslı bir değişkenin neden olduğu kenar çubuğu çökmesini düzeltin."
    ]
  },
  {
    "version": "0.12.4",
    "date": "2026-09-04",
    "highlights": [
      "MainChat'in sol kenar çubuğu gibi yeniden akması için sağ çalışma panelini uygulama penceresinin içinde tutun.",
      "Pencere sınırlarını koruyarak çalışma panelini işaretçi veya klavye kontrolleriyle iç bölmesinden yeniden boyutlandırın.",
      "Daha sorunsuz gezinme için oturum değiştirme sırasında sayfalanmış transkript okumalarını tekilleştirin.",
      "Kenar çubuğunun düzen davranışını değiştirmeden yerel bir macOS kenar çubuğu yüzey işlemi ekleyin."
    ]
  },
  {
    "version": "0.12.3",
    "date": "2026-09-03",
    "highlights": [
      "Seçilen modelin yayınlanan içerik penceresine göre içerik kullanımını göster.",
      "Modele özgü bağlam sınırlarının sağlayıcı ayarları, Oluşturucu ve çalışma zamanı genelinde tutarlı olmasını sağlayın.",
      "Modelleri değiştirirken ve etkin dönüşler sırasında Composer bağlamsal rehberliğini sabit tutun."
    ]
  },
  {
    "version": "0.12.2",
    "date": "2026-09-03",
    "highlights": [
      "Ana bilgisayarın gidiş dönüş yolculuğu tamamlanmadan önce görünen kullanıcı mesajı satırını düzeltin.",
      "Eski içeriği önlemek için göndermeden önce taslak istemini temizleyin.",
      "Daha düzgün bir görüntü oluşturma için uzun transkriptleri bir iskelet örtü altına yerleştirin."
    ]
  },
  {
    "version": "0.12.1",
    "date": "2026-09-03",
    "highlights": [
      "Sağlayıcı ayarlarını kaydettikten ve uygulamayı yeniden başlattıktan sonra alt aracı yetkisi için modelleri etkin durumda tutun.",
      "Oturumları yeniden açarken canlı yanıtları görünür tutun."
    ]
  },
  {
    "version": "0.12.0",
    "date": "2026-09-02",
    "highlights": [
      "Eşzamanlı alt aracıları Agent2Agent (A2A) protokolü üzerinden koordine edin: Çalışan eşleri Ajan Kartları olarak keşfedin, dayanıklı görevleri ve yazılan mesajları paylaşın ve görev güncellemelerini yayınlayın; bu, önceki işlem içi eş mesajlaşmanın yerini alır."
    ]
  },
  {
    "version": "0.11.4",
    "date": "2026-09-01",
    "highlights": [
      "Apple Silicon yapılarının yanı sıra yerel macOS Intel DMG ve ZIP yükleyicilerini yayınlayın.",
      "macOS güncelleyici akışlarını her iki yerel mimaride birleşik tutun."
    ]
  },
  {
    "version": "0.11.3",
    "date": "2026-08-31",
    "highlights": [
      "Her alt aracıya bir temsilci kataloğundan kendi modelini atayın veya ana görüşmenin seçimini devralmasına izin verin.",
      "Eşzamanlı alt aracıların, konu filtreli, iş parçacığı şeklinde eş mesajlaşma yoluyla birbirlerine mesaj göndermesine izin verin.",
      "Birden fazla alt temsilcinin bir konuyu turlar boyunca tartıştığı ve sonucu özetlediği yapılandırılmış yuvarlak masa tartışmaları yürütün.",
      "Model yapılandırma kontrollerini (delegasyon onay kutusu, özel model bölümü ve yazı tipi boyutları) paneller arasında uyumlu hale getirin.",
      "Yetkilendirme ipucu metnini daha temiz bir simge araç ipucuyla değiştirin."
    ]
  },
  {
    "version": "0.11.2",
    "date": "2026-08-31",
    "highlights": [
      "Sohbet alanı yanıp sönmeden son konuşmalar arasında geçiş yapın: her biri kendi bölmesini korur ve kaydırma konumu da dahil olmak üzere tam olarak bıraktığınız gibi yeniden görünür.",
      "Yukarı kaydırdığınız bir görüşmeye dönün ve o noktaya geri dönün; ilk kez açılan bir oturum hâlâ en yeni sırasında başlar.",
      "Yeni bir ileti dizisi yüklenirken, transkripsiyonun soluklaşmasını izlemek yerine mevcut ileti dizisini okumaya devam edin.",
      "Metni değiştirmeden bıraksanız bile, düzenlenmiş bir istemi yeniden deneyin.",
      "Aracının daha eski bir isteği alması yerine, otomatik bağlam sıkıştırmasının ardından elinizdeki görev üzerinde çalışmaya devam edin."
    ]
  },
  {
    "version": "0.11.0",
    "date": "2026-08-30",
    "highlights": [
      "Paket kataloğa geri dönmeden önce AI hizmetinden kendi modellerini isteyen, keşif odaklı tek bir formda bir sağlayıcı ayarlayın.",
      "Models.dev kataloğundan alınan, yetenek rozetlerini ve bağlam boyutunu gösteren, aranabilir bir listeden bir model seçin.",
      "Ek yeteneklerini ve model bağlama başına varsayılan düşünme düzeyini geçersiz kılın ve yalnızca bir modelin yayınladığı düşünme düzeylerini görün.",
      "Yalnız bir alt aracı delegasyonunu yaşam döngüsü satırlarına sahip kendi kartı olarak okuyun ve transkripti genişletmek yerine genişletilmiş bir temsilci çalıştırmasını kaydırın.",
      "Geçmiş yüklenirken konuşma özetini erişilebilir tutun ve oturumlar yüklenirken boş bir liste yerine bir çerçeve görün.",
      "Büyük bir metin bloğunu besteciye yapıştırın ve yazmayı yeniden akış yolunun dışında tutarak bir oturum dosyasına dökmesini sağlayın.",
      "Ekranlar arasında sürüklerken pencereyi bıraktığınız yerde tutun ve başlık çubuğu bandını macOS hedef sayfalarına ayrılmış halde tutun.",
      "Reddedilen dosya ve arama aracı çağrılarına ve milisaniye cinsinden verilen komut zaman aşımına karşı daha az dönüş kaybedersiniz."
    ]
  },
  {
    "version": "0.10.9",
    "date": "2026-08-28",
    "highlights": [
      "Becerileri, alt aracıları ve MCP sunucularını, düzey filtreleri, arama ve onaylanmış kaldırma özellikleriyle Ayarlar'daki tek bir yetenek çalışma tezgahından yönetin.",
      "Doğru boyutlandırılmış araç çubuğu ve boş durum kontrolleriyle, yetenek çalışma tezgahını ve ayarların üst bandını her iki temada da okunabilir tutun.",
      "Kaydırırken, oturumları değiştirirken ve mini harita üzerinde gezinirken, transkriptin yerine oturmasına gerek kalmadan uzun konuşmaların hızlı yanıt vermesini sağlayın.",
      "Geçmiş bir oturumu boş olarak göstermek yerine, eski yapılar tarafından yazılan her transkript satırını yükleyin.",
      "Bir düzenlemeyi yeniden oluştururken veya yeniden gönderirken seçtiğiniz mesajdaki transkripti kesin ve kenar çubuğunda her zaman çatallanmış bir oturumu listeleyin.",
      "Alt aracı canlılığını herhangi bir yanıta göre değerlendirin, her yerleşik alt aracının dönüşlerini sınırlayın ve süresi dolmuş bir beklemeyi başarısız yerine hala çalışıyor olarak rapor edin.",
      "Tur başına bir paylaşılan bütçede 1/2/4/8 saniye beklemeyle geçici bir sağlayıcı arızasını dört defaya kadar yeniden deneyin ve gerçek girişimi akış ortasında rapor edin."
    ]
  },
  {
    "version": "0.10.8",
    "date": "2026-08-26",
    "highlights": [
      "Windows yerel pencere kontrollerini çerçevesiz kabuktaki panel eylemlerinden izole tutun.",
      "Geçici sohbetlere, dosyalarının proje çalışmalarından ayrı kalması için yalıtılmış çalışma alanları verin.",
      "Komut başlatıcıdaki bilgi istemi geliştirmesini daha net bir bot modeli simgesiyle geri yükleyin.",
      "Kenar çubuğu kaydırma çubuklarını hareketsiz durumdayken sessiz tutarken gösterin."
    ]
  },
  {
    "version": "0.10.7",
    "date": "2026-08-25",
    "highlights": [
      "Taslakların ve devam eden dönüşlerin hizalı kalması için Composer'ın gönderme ve durdurma kontrollerini tek bir sabit yuvada tutun.",
      "İstem geliştirmeyi bağımsız bir araç çubuğu simgesi olmadan komut başlatıcıdan kullanılabilir durumda tutun.",
      "Kenar çubuğu kaydırma çubuklarının gezinme sırasında keşfedilebilir kalmasını sağlarken, kullanımda değilken daha sessiz olmasını sağlayın."
    ]
  },
  {
    "version": "0.10.6",
    "date": "2026-08-25",
    "highlights": [
      "Yeni bir oturum oluşturulmadan önce de dahil olmak üzere, Composer'da seçilen tam model için Düşünme yeteneklerini gösterin.",
      "Yeni oturumları seçilen akıl yürütme modelinin yayınlanan en güçlü düzeyinde başlatın."
    ]
  },
  {
    "version": "0.10.5",
    "date": "2026-08-25",
    "highlights": [
      "Windows pencere kontrollerini çerçevesiz kabuktaki panel eylemlerinden izole tutun.",
      "Genişletilmiş uzunluk önekine sahip yollar dahil, Windows proje klasörlerini ve dosyalarını güvenilir bir şekilde açın.",
      "Orijinal satır sonu stilini değiştirmeden CRLF dosyalarını düzenleyin."
    ]
  },
  {
    "version": "0.10.4",
    "date": "2026-08-25",
    "highlights": [
      "Konuşma seçicide yalnızca yapılandırılmış sağlayıcı modellerini göster, bu arada kayıtlı modelleri keşif kullanılamadığında kullanılabilir durumda tut.",
      "Çerçevesiz pencere kontrol bandını opak tutun, böylece sayfa içeriği hiçbir zaman yerel kontroller aracılığıyla gösterilmemelidir.",
      "Çalışma paneli açıkken sohbet genişliğini sabit tutun ve yalnızca sohbet penceresi çöktükten sonra sınırlarını geri yükleyin."
    ]
  },
  {
    "version": "0.10.3",
    "date": "2026-08-25",
    "highlights": [
      "Tek seferlik bilgi istemi iyileştirmesini geliştirerek mevcut taslağın ve dosya referanslarının bozulmadan kalmasını sağlayın.",
      "Bestecinin gönderme ve durdurma eylemlerini görünür taslak ve çalışan oturumla uyumlu tutun.",
      "TaskWait dönüşleri ve oluşturucunun yeniden yüklemeleri sırasında arka plandaki yetki verme meta verilerini koruyun.",
      "Çatallanmış oturumların geçmişini ve transkriptini dallanmadan hemen sonra kullanıma hazır tutun."
    ]
  },
  {
    "version": "0.10.2",
    "date": "2026-08-24",
    "highlights": [
      "Kenar çubuğu daraltıldığında sohbet içeriğini ve oluşturucuyu rahatça ortalanmış halde tutun.",
      "Geçmişin yeniden oynatılması da dahil olmak üzere, dosyanın tamamını belleğe yüklemeden büyük resim ekleri hazırlayın."
    ]
  },
  {
    "version": "0.10.1",
    "date": "2026-08-24",
    "highlights": [
      "Bir çalıştırma etkinken gönderilen kuyruk istemleri ve mevcut taslağı kaybetmeden bunları sırayla teslim eder.",
      "Boşta kalma ve toplam süre zaman aşımlarına sahip arka plan alt aracıları bağlanır ve bir temsilcinin zaman aşımına uğradığını gösterir.",
      "Uzun oturum geçmişlerini sınırlı sayfalara yükleyin ve yukarı kaydırdıkça önceki mesajları alın."
    ]
  },
  {
    "version": "0.10.0",
    "date": "2026-08-21",
    "highlights": [
      "Sağlayıcı başına birden fazla model yapılandırın ve bunlar arasında doğrudan besteciden geçiş yapın.",
      "Aracı yeteneklerini, daha net kapsam blokları ve menülerle yeniden tasarlanan Ayarlar stüdyosunda yönetin.",
      "Yeni bir özellik olarak ana bilgisayar panosu geçmişini eklentilere gösterin.",
      "Boş oturumların kalıcı olmasını sağlayın, böylece yeniden başlatıldıktan sonra gösterilip yeniden kullanılabilirler.",
      "Daha net bir sağlayıcı hiyerarşisi ve istikrarlı kaydırmayla model seçicinin kullanımını kolaylaştırın.",
      "Büyük dosyaların güvenilir şekilde disk belleğine alınabilmesi için Okuma sonuçlarındaki toplam satır sayısını her zaman raporlayın.",
      "Hızı sınırlı akışları yeniden denemelerde daha güvenilir bir şekilde kurtarın.",
      "Seçilen dosyaları Dosyalar panelinden açarken dosya yöneticisinde gösterin."
    ]
  },
  {
    "version": "0.9.1",
    "date": "2026-08-20",
    "highlights": [
      "Kenar çubuğunda tanınmalarını kolaylaştırmak için sabitlenen proje simgelerini belirgin hale getirin.",
      "Alt aracı etkinliğinin, tamamlandıktan sonra Çalışıyor durumunda takılıp kalmasını önleyin.",
      "Eklenti sayfalarını ve panellerini uygulama kromunun geri kalanıyla daha yakın bir şekilde hizalayın.",
      "Bestecide yazmayı ve gönderme gecikmesini azaltın.",
      "Uzun transkriptlerin daha düzgün kaydırılmasını sağlayın ve oturumlar arasında geçiş yaparken flaşın önlenmesini sağlayın.",
      "Boş ana destek çizgisini ve alta hizalanmış besteci düzenini geri yükleyin."
    ]
  },
  {
    "version": "0.9.0",
    "date": "2026-08-20",
    "highlights": [
      "Paketlenmiş Dosyalar panelinde proje dosyalarına göz atın ve bunları işletim sisteminin varsayılan uygulamasıyla açın.",
      "Çalışma paneline eklentinin katkıda bulunduğu yalıtılmış görünümler ekleyin ve pazar yerinin kaynağını ve geri çekilmiş sürüm durumunu görünür tutun.",
      "Bash çıktısını konuşmada ve etkileşimli kabukları harici terminalde tutarken yerleşik etkileşimli terminali kaldırın.",
      "Sağlayıcının hız sınırlarını yinelenen asistan mesajları olmadan yeniden deneyin, ardından yeniden deneme bütçesi tükendiğinde Devam'ı teklif edin.",
      "Model, araç, önbellek ve sıkıştırma kullanımını bir bakışta görmek için kompakt bağlam özetini kullanın.",
      "Bestecideki yerelleştirilmiş eğik çizgi komutu ipuçları aracılığıyla beş temel oturum komutunu öğretin.",
      "Karşılama ve komut ipuçları sorunsuz bir şekilde dönerken, ev ve konuşma oluşturucularını aynı hizada tutun."
    ]
  },
  {
    "version": "0.8.1",
    "date": "2026-08-19",
    "highlights": [
      "Birden fazla satıcı hesabında oturum açın ve her sağlayıcı için kullanılan hesabı seçin.",
      "Resim eklerinin ne zaman destekleneceğine karar vermek için her modelin yeteneklerini kullanın.",
      "Ortaya çıkaran modeller için doğrudan bestecinin akıl yürütme çabasını seçin.",
      "Çakışan oturumları önlemek için veri dizini başına bir QianNing Agent örneğini tutun.",
      "Ayarları daha net gruplar halinde düzenleyin ve sağlayıcı hesap yönetimini basitleştirin.",
      "Yerleşik alt aracıları üst konuşmanın izin moduyla uyumlu tutun."
    ]
  },
  {
    "version": "0.8.0",
    "date": "2026-08-17",
    "highlights": [
      "Arka plan alt aracılarına yetki verin ve konuşmayı engellemeden sonuçlarını bekleyin.",
      "Çalışan alt aracı sınırını 10'a yükseltin ve her aracının izin kapsamını devredilen çalışmaya uygulayın.",
      "Ortak arka plan görevleri için yerleşik gezgin ve düzeltici alt aracıları ekleyin.",
      "Bir kez pencereyi kapatmanın tepsiye küçültülmesi mi yoksa çıkılması mı gerektiğini sorun, ardından seçimi hatırlayın.",
      "Eklenti panellerinin uygulama dilini ve renk modunu takip etmesine izin verin.",
      "Yanıtı durdurmak yerine aynı sırada akış ortası hız sınırı hatalarını yeniden deneyin.",
      "Bir sepet kesintisinden sonra onaylanmış Plan çalıştırmalarını kurtarın.",
      "Sepetli çarpışma bildirimlerinin zaten kapalı olan bir pencereyi kırmasını önleyin."
    ]
  },
  {
    "version": "0.7.0",
    "date": "2026-08-15",
    "highlights": [
      "Eklenti dosyası erişimini her eklentinin beyan edilen dosya kapsamıyla kısıtlayın ve silinen dosyaları kolay kurtarma için çöp kutusuna gönderin.",
      "Her eklentinin bildirilen dosya kapsamını izinlerinin yanında gösterin.",
      "Eklenti ağ isteklerini her eklentinin bildirilen alan adı izin verilenler listesiyle sınırlandırın.",
      "Daha derin entegrasyonların çalışmaya devam etmesi için bilinmeyen eklenti paneli kanallarını eklentiye iletin.",
      "Geçiş yapıldığında kenar çubuğunun daralmasının titremesini önleyin.",
      "Aracı düzenlemelerini satır bağlantılı hale getirin, böylece kesintiye uğrayan düzenleme, dönüşü sessizce bitirmek yerine sorunsuz bir şekilde kurtarılır.",
      "Daha tutarlı bir arayüz için kart tipografi hiyerarşisini uyumlu hale getirin.",
      "Masaüstü kabuğunu ve aracı çalışma zamanını en son Electron ve pi sürümlerine yükseltin."
    ]
  },
  {
    "version": "0.6.0",
    "date": "2026-08-14",
    "highlights": [
      "Belirteç ve önbellek istatistiklerini görmek için tıklandığında içerik kullanım denetçisini açın.",
      "Yeni bir klavye kısayoluyla çalışma paneli görünürlüğünü değiştirin.",
      "İlk mesaj gönderilene kadar yeni görev taslaklarını geçmişin dışında tutun.",
      "Kişiselleştirilmiş tipografi için paketlenmiş OFL yazı tiplerini içeren özel bir genel yazı tipi seçici ekleyin.",
      "Daha hızlı erişim için başlatıcıda yakın zamanda kullanılan eklentileri hatırlayın.",
      "Geliştirici modu için içerik menüsüne oturum yolunu kopyala ekleyin.",
      "Yazı tipi seçici kırpmasını ve Sistem varsayılan sıfırlama sorunlarını düzeltin.",
      "Pencere kapatıldıktan sonra macOS QianNing Agent'u Dock'ta ve Cmd+Sekme'de tutun.",
      "Besteci gönderildikten sonra çöktüğünde sohbet metnini sabit tutun.",
      "Çalışma paneline daha net bir yönlendirmeyle gerçek bir boş durum verin."
    ]
  },
  {
    "version": "0.5.11",
    "date": "2026-08-13",
    "highlights": [
      "Eklenti pazarı için çevrimdışı kullanılabilirlik ve meta veri yenileme ekleyin.",
      "Daha hızlı oturum kurtarma için konuşma başına oluşturucu taslaklarını önbelleğe alın.",
      "Eklenti paneli başlıklarını yerelleştirin ve panel penceresi kromunu uyarlayın.",
      "Koyu yüzeylerdeki maskot anahtar rengini düzeltin.",
      "Daha hızlı etkileşimler için macOS başlatıcısı kısayol gecikmesini azaltın."
    ]
  },
  {
    "version": "0.5.10",
    "date": "2026-08-13",
    "highlights": [
      "Eklenti içeriğinin yerel kontrollerden uzak kalması için eklenti paneli penceresi kromunu ve güvenli alanları hassaslaştırın.",
      "Eklentiler sayfası hiyerarşisini iyileştirin ve daha net bir uzantı iş akışı için genel bakış kopyasını azaltın.",
      "Daha net bir menü çubuğu görünümü için doğru macOS tepsi şablonu simgesini kullanın."
    ]
  },
  {
    "version": "0.5.9",
    "date": "2026-08-13",
    "highlights": [
      "Daha tutarlı bir iş akışı için Hedef modunun otomatik izin işlemeyi kullanmasını sağlayın.",
      "Başka bir uygulamaya odaklanıldığında da dahil olmak üzere daha hızlı açılması için genel eklenti başlatıcıyı önceden ısıtın.",
      "Güvenilir simge durumuna küçültme, büyütme ve kapatma kontrolleriyle eklenti panellerine yerel pencere kromu verin.",
      "İki dilli dokümantasyon sitesini eksiksiz İngilizce ve Basitleştirilmiş Çince kılavuzlar ve spesifikasyonlarla yenileyin."
    ]
  },
  {
    "version": "0.5.8",
    "date": "2026-08-12",
    "highlights": [
      "Başka bir uygulamaya odaklanıldığında Windows Alt+Space genel eklenti başlatıcısını geri yükleyin.",
      "MacOS, Windows ve Linux'ta simge durumuna küçültüldüğünde QianNing Agent'un sistem tepsisinde kullanılabilir olmasını sağlayın.",
      "Açık ve koyu temalarda yerel seçim menüsünün okunabilirliğini iyileştirin."
    ]
  },
  {
    "version": "0.5.7",
    "date": "2026-08-12",
    "highlights": [
      "Tek seçimli, çoklu seçimli, özel yanıtlar, atlama ve reddetme akışlarıyla asktool soruları ekleyin.",
      "Yanıtlanmış, yanıtlanmamış ve atlanmış göstergelerle çoklu soru ilerlemesini görünür tutun.",
      "Etkileşimli soruları Plan ve Hedef onaylarıyla aynı oluşturucu onay yüzeyine yerleştirin.",
      "Onay kartlarını basitleştirin ve bir sonraki istek için seçilen onay modunu hatırlayın."
    ]
  },
  {
    "version": "0.5.6",
    "date": "2026-08-11",
    "highlights": [
      "Kurulu eklentileri mevcut çalışma alanından ayrılmadan genel klavye başlatıcısından açın.",
      "Uzun konuşmaların okunabilir kalmasını sağlamak için genişletilmiş düşünme, araç ve alt aracı ayrıntılarını daraltın.",
      "Görev yapılandırmasını etkin dönüşler sırasında kullanılabilir durumda tutun ve durduktan sonra üretim istatistiklerini gösterin.",
      "Daha net görsel gruplama için arayüz genelinde köşe hiyerarşisini hassaslaştırın."
    ]
  },
  {
    "version": "0.5.5",
    "date": "2026-08-11",
    "highlights": [
      "Paralel alt aracıları ve bunların görev ilişkilerini doğrudan konuşmada görselleştirin.",
      "Yapıştırılan dosya referanslarını kompakt tutun ve bir dönüşü durdurduktan sonra çiplerini geri yükleyin.",
      "Oturum oluşturma sırasında mod kontrollerini kullanılabilir durumda tutun ve transkript gönderildikten sonra sabitlendi.",
      "Yerel araçlar yanlış bir dosya yolu aldığında daha sorunsuz bir şekilde kurtarma yapın.",
      "Kenar çubuğu altbilgisi eylemleri ve kullanıcı mesajlarındaki sarılmış bağlantılar iyileştirildi."
    ]
  },
  {
    "version": "0.5.4",
    "date": "2026-08-08",
    "highlights": [
      "Boş ev maskotunu daha yavaş boşta poz değişiklikleri ve fareyle üzerine gelindiğinde sürekli oynatmayla iyileştirin."
    ]
  },
  {
    "version": "0.5.0",
    "date": "2026-08-07",
    "highlights": [
      "Kullanıcı tanımlı aracılar, sabitlenmiş modeller, ilişkilendirme ve oturum kalıcılığı ile bir Görev aracının arkasında sınırlı alt aracıları çalıştırın.",
      "Kayıt defteri yeniden yüklemeleri ve daha net salt okunur durumuyla Uzantılardaki alt aracıları yönetin.",
      "Boşta kalma süresi sırasında, transkript geçmişini koruyarak ve sıkıştırma satırları ile uyarıları göstererek bağlam denetim noktaları hazırlayın ve yükleyin.",
      "İkinci sözleşme modu olarak Hedef modunu ekleyin ve mod komutları aracılığıyla yapıştırılan dosya referanslarını koruyun.",
      "Ana bilgisayar yeniden bağlandığında, daha sessiz rutin sökme tanılamalarıyla alt aracıyı ve ana bilgisayar destekli panelleri geri yükleyin.",
      "Çalışma panelini ve uzantı yüzeylerini daha net meta veriler, kontroller ve koyu tema kontrastıyla güzelleştirin."
    ]
  },
  {
    "version": "0.4.3",
    "date": "2026-08-05",
    "highlights": [
      "Yalnızca Aracılara Özel Plan iş akışını dayanıklı Markdown kontrol noktaları, onay ve sıraya alınmış yürütme ile tamamlayın.",
      "Tek bir Uzantı kapsam kontrolüyle proje kapsamlı MCP sunucuları ve Beceriler ekleyin.",
      "Çalışma alanlarında harici yol izinlerini ve yerel arama kapsamını güçlendirin.",
      "Çözüm ve mod komutları etkin oturumu değiştirdikten sonra Plan onay yüzeylerinin kapatılmasını sağlayın.",
      "Uzun konuşmalar otomatik olarak sıkıştırılır: transkript her mesajı saklar, her sıkıştırmanın nerede gerçekleştiğini işaretler ve yeni bir oturum başlatıp başlatmayacağınıza karar verebilmeniz için sizi uyarır."
    ]
  },
  {
    "version": "0.4.2",
    "date": "2026-08-03",
    "highlights": [
      "Daha iyi şeffaflık için sohbet metni başlığında bağlam önbelleği isabet oranını göster."
    ]
  },
  {
    "version": "0.4.1",
    "date": "2026-08-02",
    "highlights": [
      "GitHub Sürümlerini güncelleyin ve standart QianNing Agent deposuna olan bağlantıları otomatik olarak güncelleyin.",
      "QianNing Agent veri havuzu adını kullanmak için projeyi, eklentiyi ve sürüm belgelerini yenileyin."
    ]
  },
  {
    "version": "0.4.0",
    "date": "2026-08-01",
    "highlights": [
      "Eklentiler artık becerilere, temalara, MCP sunucularına, yerleşik hizmetlere ve eklentiler arası mesaj veriyoluna katkıda bulunabilir.",
      "Eklenti SDK'sı tüm yeni yetenek türlerini bildirir, böylece yazarlar bunları bildirimden etkinleştirebilir.",
      "Ana bilgisayar çekirdeği, yetenek katkılarını doğrular ve eklenti başına izinleri otomatik olarak türetir.",
      "Aracı sistemi istemi artık araca duyarlı konuşmalar için eklenti tarafından bildirilen becerileri içeriyor.",
      "Eklentiler sayfası, şablon seçici, kaydetme sırasında çalışırken yeniden yükleme ve yazma araçlarıyla yeniden tasarlandı.",
      "Bir şablondan eklenti oluşturmak artık iskele klasörünü proje olarak açıyor.",
      "Daha temiz kontroller ve bağlam eylemleri içeren birleşik çalışma paneli başlık menüsü.",
      "Stiller yüzey başına kısmi parçalara bölünmüştür; yinelenen ve ölü CSS kaldırıldı."
    ]
  },
  {
    "version": "0.3.0",
    "date": "2026-07-31",
    "highlights": [
      "Ayarlar proje arşivi artık bölüm başına sayımlar, canlı arama ve sıralama kontrolleri ile gruplandırılmış bölümleri (Sabitlenmiş / Tümü / Arşivlenmiş) gösteriyor.",
      "Çalışma paneli yerleştirme alanı genişliği, daha iyi yerleşim oranları için daha dardır.",
      "Açık temadaki geçiş stilini düzeltin."
    ]
  },
  {
    "version": "0.2.11",
    "date": "2026-07-31",
    "highlights": [
      "Genel Arama artık sohbetleri, sayfaları, Ayarları ve yerleşik veya eklenti komutlarını tek bir yerde buluyor.",
      "Görünüm kontrolleri artık tema ve dil önizleme kartlarını kullanıyor; otomatik dil, işletim sistemi yerel ayarını doğru şekilde takip ediyor.",
      "Ayarlar artık daha net gezinme için özel Yapay Zeka ve Kısayollar bölümlerine sahip.",
      "Aracı artık katmanlı AGENTS.md/CLAUDE.md proje talimatlarını global ve proje AGENTS.md düzenleyicileriyle birlikte yüklüyor.",
      "Proje arşivi artık oturum başlıklarını arıyor ve en yeni etkinlikleri, oturum sayılarını, zaman damgalarını ve genişletilebilir geçmişi gösteriyor.",
      "Korumalı alana alınmış önyükleme gerilemesinin neden olduğu masaüstü başlatma hatasını düzeltin.",
      "Çevrimdışı sözdizimi vurgulamayı ve yerel terminal desteğini korurken denetlenen macOS paketlenmemiş uygulama alanını yaklaşık %55 azaltın."
    ]
  },
  {
    "version": "0.2.10",
    "date": "2026-07-30",
    "highlights": [
      "Geliştirilmiş kontrollere sahip Codex/WorkBuddy tarzı konuşma üst çubuğu ekleyin.",
      "Daha iyi okunabilirlik için sohbet metnini ve işaretlemeli düzyazı stilini yenileyin.",
      "Çalışma paneli başlığını içerik menüsüyle birleştirin ve kenar çubuğu daraltmayı canlandırın.",
      "Daha temiz bir arayüz için araç başlatıcılarını tek bir açılır menüde birleştirin.",
      "Çalışma panelini genişletmek yerine sabit pencerenin içine yerleştirin.",
      "Üst çubuk kontrollerini cilalayın: yinelenenleri kaldırma geçişi, kontrolleri koruma, macOS hizalaması."
    ]
  },
  {
    "version": "0.2.8",
    "date": "2026-07-29",
    "highlights": [
      "Güncelleme istemleri ve Ayarlar artık yerelleştirilmiş sürüm notlarının tamamını açıyor.",
      "Çalışma paneli genişletme ve daraltma animasyonları daha akıcı görünüyor.",
      "Uzun konuşmalar, büyük boyutlu araç-sonuç gruplarını daha güvenilir şekilde sıkıştırır."
    ]
  },
  {
    "version": "0.2.7",
    "date": "2026-07-28",
    "highlights": [
      "İşaretleme yanıtları görüntüleri, sesleri ve videoları satır içi olarak işleyebilir.",
      "Uzak görüntüler güncellenmiş içerik güvenliği ilkesiyle görüntülenir.",
      "Medya işaretlemesi temizlendi, böylece yalnızca güvenli etiketlere izin verildi."
    ]
  },
  {
    "version": "0.2.6",
    "date": "2026-07-28",
    "highlights": [
      "Dönüş sınırı bağlamı kontrol noktaları, geçmişi gizlemeden uzun sohbetleri sıkıştırır.",
      "Önbelleğe alınmış transkriptler ve kararlı bir çerçeveyle daha sorunsuz konuşma geçişi.",
      "Yerleşik araçlar sabit genişliği korur, böylece sohbet çalışma panelinin yanında okunabilir kalır.",
      "Proje menüsü, sistem dosya yöneticinizdeki klasörü açabilir.",
      "Besteci bilgi istemi satırları artık önde gelen marka simgesini göstermiyor."
    ]
  },
  {
    "version": "0.2.5",
    "date": "2026-07-28",
    "highlights": [
      "Çalışma paneli gezinmesi, daha net bir araç rayıyla yeniden tasarlandı.",
      "Pencere yeniden boyutlandırma panel uyumlu olduğundan düzen tahmin edilebilir kalır.",
      "Akış oluşturma işlemleri daha hızlı etkileşim için yalıtılmıştır.",
      "Yeni akıl yürütme oturumları mümkün olduğunda varsayılan olarak maksimum düşünmeyi kullanır.",
      "Konuşma metni siz gönderdikten sonra en son iletiye sabitlenmiş halde kalır."
    ]
  },
  {
    "version": "0.2.4",
    "date": "2026-07-28",
    "highlights": [
      "Besteci çipleri, alt öğelerin tamamen görünür olmasını sağlar.",
      "Opus 5 desteği dahil daha yeni Claude modelleri için pi-ai güncellendi."
    ]
  },
  {
    "version": "0.2.3",
    "date": "2026-07-28",
    "highlights": [
      "Kabuk kopyası yerel ayarlarda sade kullanıcı dilinde yeniden yazıldı.",
      "Seçim, CJK etiketleri ve fareyle üzerine gelme hareketi cilalama.",
      "Çalışma paneli ve Ayarlar ışık yüzeyleri iyileştirildi.",
      "Ön sürüm yüklemeleri artık daha yeni kararlı GitHub sürümlerini keşfediyor."
    ]
  },
  {
    "version": "0.2.2",
    "date": "2026-07-27",
    "highlights": [
      "Resmi uzaktan katalog ve ayrıntı bölmeleri içeren eklenti pazarı.",
      "Yalıtılmış eklenti panelleri ve geçitli yüksek riskli API'ler.",
      "Projeler veya oturumlar oluşturmak için bölüm araç çubuklarına sağ tıklayın.",
      "Başlangıç ​​ekranı, daha yumuşak hareket ve i18n cilası.",
      "Çalışma paneli üst gezintisi, araçları açmak için sağ tıklamayı destekler."
    ]
  },
  {
    "version": "0.2.1",
    "date": "2026-07-27",
    "highlights": [
      "Çalışma paneli araçları görüşme başına korunur.",
      "İnceleme girişi, düzenlemeleri yapan oturumun kapsamına alınır."
    ]
  },
  {
    "version": "0.2.0",
    "date": "2026-07-27",
    "highlights": [
      "Kenar çubuğu, projeleri ve oturumları daha net görev durumuyla ayırır.",
      "Asistan yanıtlarını çatallayın veya düzenleyin; yalnızca simge içeren mesaj araç çubukları.",
      "Başarılı dosya düzenlemelerinden sonra çalışma alanı inceleme girişi.",
      "DevTools için klavye kısayol eşlemeleri ve geliştirici modu.",
      "pi model kataloğu, sağlayıcı modellerinin otoritesidir.",
      "Düşünme kontrolü, bestecideki modun yanında bulunur."
    ]
  },
  {
    "version": "0.1.1",
    "date": "2026-07-26",
    "highlights": [
      "İlk genel yayın: yerel öncelikli AI kodlama aracısı masaüstü istemcisi.",
      "Akış, düşünme düzeyleri ve model yönetimi içeren Sohbet ve Temsilci modları.",
      "İzin geçişi, terminal, tarayıcı ve git incelemesi içeren çalışma alanı araçları.",
      "Depolama, gizli diziler, oturumlar ve bildirimler için Rust ana bilgisayar çekirdeği.",
      "Eklenti temeli artı çift İngilizce / 简体中文 kullanıcı arayüzü.",
      "GitHub Sürümlerine göre güncelleme kontrolleri (desteklendiği yerlerde uygulama içi)."
    ]
  }
];
