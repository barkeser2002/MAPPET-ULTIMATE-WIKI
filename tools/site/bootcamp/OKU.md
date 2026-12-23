# Bootcamp dersleri

Sitedeki kurs (`bootcamp/`) bu klasörden üretilir. Bir ders = `dersler/NNN-slug.md`. Sayı, dersin müfredattaki sırasıdır (1 ile 126 arası); ders dosyaları bu sırayla dizilir. `mufredat.py` sayıyı denetler.

```text
python tools/site/bootcamp.py --json     dersleri JSON olarak yazar, biçim hatasını söyler
python tools/site/bootcamp.py --dizin    wiki'deki ders listesini (bootcamp/index-N.md) yeniler
node tools/site/bootcamp/sina.js [slug]  her görevi çalıştırır (--ayrinti: kalanların mesajları)
python tools/site/uret.py --sun          siteyi üretip yerelde açar (yayındaki gibi: yalnız anlatımı olan dersler açık)
python tools/site/uret.py --sun --taslak-dersler   bütün dersleri açar; yeni dersi denemek ve anlatımını hazırlamak için
python tools/site/mufredat.py cikti.md   müfredatı tek dosyada toplar, kapsamını denetler
```

Hangi parçanın ne öğrettiği `mufredat/` içindedir (kolay, orta, zor-1, zor-2); `kapsam.txt` Mappet'in her panelini ve API sınıfını bir parçaya bağlar. Yeni ders yazmadan önce oradaki parçaya bak; ders yayına girince satırından `| Başlık | yeni` kısmını sil.

## Ders dosyası

```text
# Başlık
slug: sayfa-adi            adres; yayına girince değiştirme, öğrencinin ilerlemesi buna bağlı
seviye: kolay              kolay, orta ya da zor
bolum: Kodun dili          seviyenin konusu; liste bootcamp.py, SEVIYELER
sure: 4                    sesli anlatımın hedef süresi, dakika
simge: chest               tema/bootcamp/simgeler.js içindeki bir eşya
hedef: ...                 dersin başında yazar
ozet: ...                  kurs sayfasında yazar

Giriş metni.

## Adım adı
ortam: {"can": 6, "kontrol": ["can"]}
bravo: Görev geçilince yazan cümle.

Anlatım. Bağlantılar depo köküne göre: [state](kopya-kagidi/state.md)
```

Adımın içindeki özel kod blokları:

| Blok | Ne |
| --- | --- |
| `gorev` | Öğrenciden istenen |
| `baslangic` | Editöre gelen kod. Denetimden **kalmalı** (yalnız çalıştırılacaksa `hazir: evet`) |
| `cozum` | Denetimden geçmeli |
| `ipucu` | Birden çok olabilir |
| `denetim` | Aşağıda |
| `baska`, `yanlis` | Sayfada görünmez. `baska` geçmeli, `yanlis` kalmalı; sina.js bakar |
| `secenek` | Kodlu görev yerine soru: `- [x] metin :: açıklama`, tek doğru |

`## Son` dersin kapanışıdır.

Kod yazılmayan üç adım türü daha var:

| Blok | Ne |
| --- | --- |
| `liste` | Gerçek oyunda yapılacaklar: `- metin :: nasıl yapılır`. Hepsi işaretlenince adım biter; "Sonra yaparım" ile geçilebilir |
| `tasi` | Doğru kutuya taşıma: `- parça => kutu :: doğru olunca yazan açıklama`, yanında `gorev` |
| `kurulum` | Panel dersi, aşağıda |

## Panel dersi

Öğrenci kod kutusu yerine Mappet panelinin çalışan küçük kopyasını kullanır. Kurduğu her şey tek bir JSON nesnesidir (kurulum): `scripts`, `settings`, `blocks`, `items`. `tema/bootcamp/mpanel.js` paneli çizer, `tema/bootcamp/mappet.js` kurulumu taklit dünyada yaşatır: tetikleyiciler, `/mp` komutları, bloklar, eşyalar.

```text
## Adım adı
bolumler: scripts                         düzenlenebilen panel bölümleri; ötekiler yalnız ne işe yaradığını yazar
ac: scripts/merhaba                       isteğe bağlı: adım açılınca panelde açılan yer
ortam: {"kip": 1, "kontrol": ["sag", "kip"]}
```

- `kontrol` düğmeleri: `f6`, `sag` ve `sol` (tetikleyici bloğuna tıklama), `esya` (elindekine sağ tık), `esyaAc` (END), `giris`, `kip`, `sohbet` (`/mp` komutları da burada yazılır), `gun`, `gece`, `el` (`esyalar` listesinden eline alma), `yuru` (`"yerler": [["Köye gir", x, z], ...]` için birer düğme; oyuncu kendisi yürür), `blok:N` ve `sol:N` (N. bloğa sağ / sol tık; yaratıcı modda düzenler). Blok düğmesinin yazısı kayıttaki `ad`, `sagYazi`, `solYazi` alanlarındandır.
- NPC derslerinde: `npc` (dünyadaki her NPC için "sağ tık" düğmesi), `npcVur` ("vur" düğmesi), `cagir:muhafiz` ("yeniden koy": eskisini siler, paneldeki kaydın bugünkü halinden yenisini `"koy": [x, z]` noktasına koyar), `yere` ve `hava` (elde `mappet:npc_tool` varken). `"canavar": true` zombileri saldırgan yapar.
- `"dunya": "demirci"` ya da `"meydan"` hazır blok listesini ekler (`dunyalar.py`); yeni dünya oraya bir işlevdir.
- `"konum": [x, z]` oyuncunun başladığı yer, `"defterGoster": true` defteri ekranda tutar, `"herkes"` öteki oyuncularınkini de gösterir. Renkli blok: `["wool", x, y, z, 14]`.
- Dünya blokları (`blocks`): `trigger`, `region`, `emitter`, `condition_model`. Alanları `tema/bootcamp/bolge.js` başındadır. Koşullar: `{ "kip": "kosul", "bloklar": [...] }` ya da `{ "kip": "ifade", "ifade": "..." }`; blok türleri `kosul.js` ve `mpanel-dunya.js` içinde. İfade hesabı gerçek McLib motoruyla karşılaştırıldı.
- NPC kaydı: `"npcs": { "ayla": { "durumlar": { "default": { "morph": "...", "yenilmez": true, "etkilesim": [...] } } } }`. Yazılmayan alanlar `kayit.js` içindeki `HAL` değerlerini alır; bütün alan adları oradadır. Dünyadakiler: `"canlilar": [{ "npc": "ayla", "x": 0.5, "z": 5.5, "hal": {...} }]`; `hal` yazılmazsa panelden kopyalanır. NPC aracının seçimi: `"arac": { "npc": "ayla", "durum": "default" }`.
- Diyalog: `"dialogues": { "demirci": { "ana": 1, "dugum": [{ "no": 1, "tur": "tepki", "x": 0, "y": 0, "metin": "..." }], "bag": [[1, 2]] } }`. Düğüm türleri ve alanları `kayit.js` `DUGUM` içinde; `bag` sırası çocukların sırasıdır.
- `kurulum` ilk hal (JSON), `adimlar` çözümün insan için yazılmış hali.
- `cozum`, `baska`, `yanlis` kurulumu değiştiren koddur: `k` kurulum, `yap("komut:/mp ...")` öğrencinin yaptığı işi ekler. İşler: `komut:/...`, `sohbet:...`, `calistir:ad`, `f6:ad`, `blok:sag`, `blok:sol`, `esya:sag`, `giris`, `bolge:gir:N`, `bolge:cik:N`, `bolge:itti:N`, `durum:~ad=değer` (panelden sunucuya yazılan durum; `~` yoksa oyuncuya).
- `denetim` içinde: `d.k` kurulum, `d.script(ad, fonksiyon)`, `d.blokaTikla("sag", n)`, `d.is({ tur: "esya" })`, `d.yapti(/^komut:.../)` (sayfa, panelde bir şey kaydedilince ize `kaydet` yazar: "düzelttikten sonra yaptı" demek için `d.k.yapilan` içindeki sıraya bak), `d.komutlar()` (öğrencinin komutlarını boş dünyada yeniden çalıştırır), `d.puan(ad, sunucu)`, `d.durum(ad, false)` (oyuncunun satırı; ikinci değer yoksa sunucunun; satır yoksa `null`), `d.git(x, z)` (yürütür), `d.gece()`, `d.bolgede(x, z, n)`, `d.kapiAcik(x, y, z)`, `d.gorunum(n)` (n. koşullu modelin gösterdiği morph).
- NPC ve diyalog işleri: `cagir:muhafiz` (çözümde yazılınca NPC'yi gerçekten koyar), `npc:konus:ayla`, `npc:oldu:haydut`, `npc:dogdu:haydut`, `arac:koy:ayla`, `arac:sil:ayla`, `arac:duzenle:ayla`, `yanit:demirci:2` (düğümün `no` değeri), `konusma:kapandi:demirci`.
- NPC ve diyalog denetimi: `d.npc(id, n)`, `d.npcler(id)`, `d.npcHal(id, durum)` (paneldeki kayıt), `d.tazeNpc(id)` (eskisini kaldırıp panelden yenisini doğurur), `d.konus(id)`, `d.vur(v, n)`, `d.diyalog(id)`, `d.konusma()` (`{ metin, yanitlar }` ya da `null`), `d.yanitla("yanıtın bir parçası")`, `d.oyuncudaki("iron_sword")`, `d.ver("tripwire_hook")`.
- Görev, fraksiyon, üretim kayıtları: `quests`, `chains`, `factions`, `crafting`; bütün alan adları ve ilk değerleri `kayit.js` içinde (`K.gorev`, `K.HEDEF`, `K.zincir`, `K.fraksiyon`, `K.masa`, `K.TARIF`). Kurulumda `"gorevler": ["koruyucu"]` oyuncunun elinde başlayan görevlerdir. Oyuncunun puanı ve bitirdiği görevler defterdedir: `"defter": { "factions.koylu": 90, "quests.koruyucu": 1 }` (ortamda).
- Bu konunun düğmeleri: `vur` (yakındaki canavara), `canavar` (iki zombi, iki iskelet çağırır; yeri `"canavarYeri": [x, z]`), `gunluk` (J). `"canavar": "hafif"` canavarların vuruşunu 1 yapar. `koy` her NPC için ayrı da yazılır: `"koy": { "muhafiz": [-4.5, 9.5], "haydut": [5.5, 9.5] }`.
- İşler: `gorev:alindi:ID`, `gorev:sayildi:ID` (öldürme hedefinde bir artış), `gorev:bitti:ID`, `gorev:birakildi:ID`, `gunluk`, `masa:acildi:ID`, `uretildi:MASA:Tarif başlığı`.
- Denetimi: `d.gorevAl(id)`, `d.gorev(id)` (`{ tamam, hedefler: [{ n, cok }] }` ya da `null`), `d.oldurt("zombie", 3)`, `d.oldurt("mappet:npc", 1, "haydut")`, `d.topla("bone", 5)` (yerden alır; `d.ver` "Anında" görevlere baktırmaz), `d.zincir(id, kisi)` (`["koruyucu:sunulur"]`), `d.gorevDugme(id)` (açık diyalogdaki Kabul et ya da Tamamla), `d.sistem.gorevVer(d.oyuncu, id)` (teslim), `d.taraf(id)`, `d.tarafPuani(id)`, `d.masa(id)`, `d.uret(no ya da başlık)`, `d.bosalt()`, `d.verAdli(id, ad, n)`.
- Olay ve fonksiyon: `"events": { "odul": { "ana": 1, "dugum": [...], "bag": [[1, 2]] } }`, `"functions"` aynı biçimde, üstüne `girdiler, ciktilar, test, saf, eylem`. Düğüm türleri ve alanları `kayit.js` `DUGUM`, davranışı `olay.js`, panel alanları `mpanel-olay.js`. Tetikleyici bloğu `{ "tur": "event", "ad": "odul" }`; komut `/mp event trigger|stop`. Çalışan düğümler oyunun köşesindeki haritada yanar.
- Olay denetimi: `d.olayCalistir(ad, "{seviye:5}")`, `d.dugumler(ad)` (çalışan düğüm türleri, sırayla), `d.fonksiyon(ad, { seviye: 5 })` (sonucu), `d.grafik("events", ad)`.
- Panel dersinde sandık: `ortam.kaplar` (aşağıda) ve `kontrol: ["tikla:0,64,4:Sandığa sağ tıkla"]`; iş `tikla:0,64,4`, denetimde `d.is({ tur: "blok", x, y, z, el: "sag" })` → `{ iptal, acildi }`.
- Düğüm grafiğinde yeni düğüm seçili düğümün altına konur. Seçili düğüm yokken en alt görünmüyorsa görünen yerdeki ilk boşluğa konur, öteki düğümler yerinden oynamaz.
- Yeni tetikleyici türü: `mappet.js` `TETIK` (ne yapar) ve `mpanel.js` `TETIK` (alanları). Yeni panel bölümü: `mpanel.js` `FORM`, dünyadaki bloklar için `mpanel-dunya.js`. Davranışı ve etiketleri Mappet kaynağından al.

## Denetim

Her `dene(...)` temiz bir dünyada öğrencinin kodunu çalıştırır. `dene` satır başında olmalı; etiketi sayfada listelenir.

```javascript
dene("Canı 6 olan uyarı alıyor", function (d, kod) {
  d.calistir();
  d.olsun(d.gordu("canın az"), "Can 6 iken uyarı gelmedi.");
}, { can: 6 });
```

`d` ve `kod` neler yapabilir: `../tema/bootcamp/denetim.js` (varlık ekleme, öldürme, gün atlama, blok okuma dahil). Neden cümlesi öğrenciye gösterilir: ne beklendiğini ve ne olduğunu söyle, suçlama.

- Anlatım, öğrencinin hatasına verdiği cevabı neden cümlesinden tanır ve sayfa ilk düşen denetimi gösterir. Var olan cümleleri değiştirme, yeni `dene(...)` satırını adımın sonuna ekle.
- Sesli derste adımın metni gizlidir, yalnız görev kutusu görünür. Öğrencinin yazacağı her sabit değer (sayı, kimlik, morph metni, süre) görev metninde ya da başlangıç kodunda dursun.
- Panel derslerinde olaydan çalışan bir script hata verirse denetim, sonuç doğru görünse de geçmez. Bilerek hata verdiren denetimde `d.hataBekleniyor = true` yaz.
- Denetimin kendisi yarıda kesilirse (öğrenci `return` unutmuş, metin yerine nesne saklamış) sayfa genel bir cümle yazar: hangi fonksiyondan ne döndüğünü söyler. Asıl hata konsoldadır, `sina.js` de "denetimi yarıda kesti" diye sayar.
- Yön, yer ve sınır iste: oyuncu 0,0'dan uzakta ve çapraz bakarken, eksi koordinatta, tam sınırdaki sayıyla. `continue` yerine `return` yazanı yakalamak için `d.karistir()` çağır: `getEntities` listesinde oyuncular sona geçer.

## Ortam

Oyunun altındaki düğmeler ekrandaki kodu çalıştırır: öğrenci Çalıştır'a basmadan kodu değiştirmişse önce yeni kod yüklenir (`isci.js`, `yeniKod`). Tuşlar ve `savas-ekran.js` düğmeleri de böyledir. Yalnız `sonra`, `geri` ve `git` eski işi sürdürür; `cik`, `gir`, `kapat`, `soyle` ve tuşlar yeni kodu yükler ama `taze` dünyayı baştan kurmaz. Sunucu tetikleyicisi, tuş ya da düğme fonksiyonu hata verirse hata iki yerde çıkar: editörün altında ve oyunun sohbetinde "(sunucu günlüğü) satır N: ..." diye.

`can, enCok, aclik, seviye, egil, kos, suda, yaw, pitch, elde, esyalar, oyuncular, varliklar, bloklar, defter, zaman, yagmur` dünyayı kurar.

- Eşya: `"stick"`, `["apple", 3]` ya da `{"id": "tripwire_hook", "n": 1, "ad": "§6Anahtar", "lore": ["..."], "etiket": "{kapi:\"zindan\"}"}`
- `"ad": "Oyuncu"`: öğrenci karakterine başka ad vermiş olsa da bu adımda oyuncunun adı budur. Kodda ya da denetimde "Oyuncu" adı geçiyorsa yaz; sina.js çözümü bir de başka adla dener
- `varliklar`: `[["zombie", 3, 1.5], ["cow", -2, 2, {"can": 5, "ad": "Sarı"}]]` (tür, x, z)
- `bloklar`: `[["stonebrick", 0, 64, -2]]`; oyuncu x 0.5, y 64, z 0.5 noktasında, altı çimen (y 63)

- `kaplar`: sandık, fırın, levha: `[{"id": "chest", "yer": [2, 64, 3], "meta": 3, "ic": {"0": ["apple", 3]}, "ad": "Ganimet", "veri": {"ganimet": true}}, {"id": "standing_sign", "yer": [1, 64, 3], "yazi": ["Satır"]}]` (`veri` = `getTileData`). Denetimde `d.kap(x, y, z)` (`[{ goz, id, n }]`), `d.kapta(id, x, y, z)`, `d.kapBosalt(x, y, z)`, `d.blokTikla(x, y, z, kim)`.

Sayfaya özel olanlar:

- `tetik: "blok"`: `block_interact`; `"tik": [["Sandığa sağ tıkla", 2, 64, 3], ...]` her blok için bir düğme, ilki Çalıştır'da kullanılır. 3B ekranda sağ tık da olur.
- `tetik`: `calistir` (varsayılan), `sagtik`, `giris`, `konsol`, `vurus` (zombi oyuncuya), `oldur` (oyuncu yaratığa; türü `oldur` ile, yoksa zombi), `sohbet` (`mesaj` ile örnek yazı)
- `kontrol`: oyunun altında çıkacak ayarlar: `can, aclik, seviye, egil, kos, yagmur, gece, yaw, pitch, ilerlet` (1 dakika), `gun` (ertesi gün)
- `defterGoster`: state defterini gösterir
- `yon`: oyuncunun baktığı yönü yerde okla gösterir

Görünüş, ses, HUD ve kamera (kural `gorunum.js`, `ses.js`, `poz.js`; ekran `gorunum3b.js`; panel `mpanel-gorunum.js`):

- `gorus`: 1 arkadan, 2 önden bakış. `morph`: oyuncu bu morph'la başlar (NBT metni).
- `npcler`: kod adımında NPC, `[{"npc": "muhafiz", "x": 0.5, "z": 4, "ad": "§eMuhafız", "morph": "{...}", "elde": "iron_sword", "can": 20, "bak": false}]`. `tetik: "npc"` scripti ilk NPC'ye bağlar: subject NPC, object oyuncu.
- Ortamda `yaw` ve `pitch` yoksa oyuncu ilk karede varlıkların ortasına döner; biri yazılıysa yazılan yönde durur.
- `bolgeler`: kod adımında bölge, `[{"yer": [x, z], "r": 2, "giris": "girdi", "cikis": "cikti", "tik": "..."}]`; değerler scriptin fonksiyon adlarıdır. Böyle adımda `yerler` düğmesi editördeki kodu da yükler; kod hiç yüklenmeden yürüyerek girilirse sohbet bunu söyler. `yerler` kod adımında da çalışır; dördüncü sayı varınca bakılacak yöndür (yaw).
- `huds`: hazır HUD sahneleri, `{"amblem": {"morphlar": [{"morph": "{...}", "orto": true, "ox": 0.08, "oy": 0.75, "olcek": [32, 32, 32]}]}}`. `dokular`: yüklenmiş resimler (`["amblem.png"]`), `sesler`: yüklenmiş sesler (`{"koy_muzigi": {"sn": 96}}`). Çizilmiş dokular: `amblem`, `altin`, `cerceve`; başka ad mor-siyah kare olur.
- `sahneler`: Aperture sahnesi, `{"kale_turu": {"sure": 120, "kare": [[tick, x, y, z, yaw, pitch], ...]}}`.
- `kontrol` ekleri: `npcTik` (NPC'ye sağ tık), `hasarAl` (zombi vurur, `hasarFonksiyonu` ya da `vuruldu` çalışır), `fonk:ad:Düğme yazısı` (scriptin bir fonksiyonu), `yuru`.
- Panel kurulumu: `huds`, `sounds`, `textures`, `bilgisayar: {"sesler": [{"ad", "mb", "sn"}], "resimler": [{"ad", "mb", "w", "h"}]}` (yükleme penceresindeki dosyalar). İşler: `ses:yuklendi:ID`, `ses:dinle:ID`, `ses:kopya:ID`, `doku:yuklendi:ID.png`, `doku:kopya:ID.png`.
- Denetimde: `d.npcle(id, fonksiyon)`, `d.hasarAl(n, fonksiyon)`, `d.morf(v)`, `d.morfAdi(v)`, `d.morfMetni(v)`, `d.poz(v)` (o tickte görünen açılar), `d.pozFark(a, b)`, `d.goruntu(kim)` (havadaki görüntüler), `d.hud(id, kim)`, `d.calan(kim)` (çalan sesler), `d.sesHatasi(ad)`, `d.cekimde()`, `d.hiz()`.

Hasar, tuşlar ve birden çok oyuncu (kural `savas.js`, tuş kodları `tuslar.js`; ekran `savas-ekran.js`; tuş düzenleyicisi `mpanel-tus.js`). Bütün alanlar ve düğmeler `savas.js` ile `savas-ekran.js` dosyalarının başında yazılıdır:

- Ortam: `gercekHasar` (iki hasar olayı, on ticklik dokunulmazlık, zırh hesabı), `zirh`, `hasarSayisi` (vuruşun üstünde sayı), `olaylar` (kod adımında sunucu tetikleyicisi, `{"entity_attacked": "saldiri"}`), `tuslar` (`[{"tus": "R", "fonksiyon": "atil", "birak": true}]`; boş dizi tuşları açar), `taze` (her Çalıştır'da dünya baştan kurulur, oyuncu yerinde kalır, süren `git` yürüyüşü kesilmez; `"taze": "kod"` yalnız kod değişince: ilk deneme defterde iz bırakıyorsa bunu yaz), `basaDon` (`taze` ile: yer, yön ve oyun modu da başa döner; kamera sahnesi oyuncuyu havada bırakabilen adımda yaz), `yandan` (`"gorus": 1` ile yandan bakış). Oyuncuda `yuruyen`, `dongu`, `defterde`; yerde duran eşya `["item", x, z, {"esyasi": "bone"}]`.
- `kontrol` burada dizidir, son öğe düğme yazısıdır: `["tus", "R", "Atıl"]`, `["saldir", "zombie", 4, "Zombi vursun"]`, `["kapat", 5, "Kapat aç"]` (herkes düşüp yeniden girer: pencere, can çubuğu ve tuval kapanır, varlıklar dünyada kalır). `data-p` değeri yazısız halidir: `tus/R`, `saldir/zombie/4`.
- Panel kurulumu: `"hotkeys": [{"tur": "tus", "tus": 19, "birak": false, "tetik": [...], "kosul": {...}}]`. İşler: `tus:R`, `tus:R:birak`.
- Denetimde: `d.saldir(kime, n, vuran, tur)`, `d.hasarlar(v)`, `d.tus(t, sure, kim)`, `d.tusBas(t)`, `d.tusBirak(t)`, `d.kisayol(t)` (`{ ad, fonksiyon, birak, kosul }` ya da `null`), `d.kisi(ad)`, `d.gotur(ad, x, z)`, `d.soyle(kim, yazi)`, `d.cikis(ad)`, `d.giris(ad)`, `d.yenidenBaslat(sn)`, `d.puanYazi(ad, satir)`, `d.iz(ad)`.
- Bu dersler `kale`, `nobet`, `parkur` ve `atis` dünyalarını kullanır (`dunyalar.py`). Sayfadaki denetim de sina.js gibi adımın `ortam` satırıyla çalışır; `dene(...)` üçüncü değeriyle üstüne yazabilir.

Boss arenası (122 ile 125; kural `arena.js`, düğmeler `arena-ekran.js`, dünya `arena`):

- Ortam: oyuncuda `"savasci": {"npc": "gardiyan", "ara": 14, "kacar": true}` (yanındaki oyuncu kendisi dövüşür, kırmızı çemberden kaçar), panel adımında `taze` (script değişince dünya baştan kurulur, sen yerinde kalırsın), `"defterGoster": ["arena", "odul_*"]` (yalnız bu satırlar). Çantaya sığmayan eşya yere düşer.
- `kontrol`: `["dovus", "gardiyan", "Bossa vur"]`, `["kac", "Çemberden çık"]`, `["kapi", "Ece", 0, "Ece de girsin"]`, `["isinla", 18, -6, "Uzağa ışınlan"]`, `["doldur", "..."]`, `["bosalt", "..."]`, `["hafta", "..."]`, `["komut", "/mp ...", "..."]`.
- Denetimde: `d.kapi(ad, n)`, `d.cemberler()` (kırmızı tozla çizilenler: `[{ x, z, r, n, tick }]`), `d.doldurCanta(kim, id)`, `d.gozBosalt(kim, göz)`, `d.esyasi(kim, id)`, `d.yerde(id)`.
- Ölçüm tablosunda `scheduleScript` ile zamanlanan iş `tick mappet server tick` satırına girer; adıyla zamanlanan fonksiyonun ayrıca `script ad:fonksiyon` satırı olur (`olcum.js`).

Pencereler: `createUI` (sunucu yarısı ve denetim `uiyap.js`, oyuncunun ekranındaki yarı ve yerleşim `uiistemci.js`, çizim `uiciz.js`) ve Athena tuvali (`athena.js`, çizim `athenaciz.js`):

- Ortam: `paketler` (`[["Hileli: adet -5", {"adet": -5}, "al", "Ece"]]`: düğme yazısı, veri, basılan id, oyuncu, pencereyi açan sohbet yazısı; panel adımında da çalışır; düğmeleri `kontrol: ["paket"]` ile çıkar), `paketSay: true` (köşede güncelleme sayısı), `athena: true` ya da `["Ece"]` (kimde Athena UI var; yazılmazsa kimsede yok). Pencerede kullanılacak hazır doku: `ahsap` (`dokular`a yaz).
- `kontrol`: `["pencereTus", 28, "Enter'a bas"]` açık pencereye tuş yollar (klavyesi olmayan öğrenci için; numara `keybind` ile aynı). `data-p` değeri yazısız halidir.
- Penceredeki parçaların `data-p` değeri `ui/KİMLİK`, kimliksiz düğme ve yazıda `ui/#YAZI`. Pencere açıkken sohbet karartmanın üstünde durur; pencere sığmazsa ölçek küçülür, sayfanın Kapat düğmesi boş köşeye geçer.
- Ortam `izle: 2`: doğru cevaptan sonra script çalışmayı sürdürüyorsa "Oyunu izle" bu kadar saniye bekler (yazılmazsa 7).
- Denetimde sonuç güne bağlıysa günü sabitle: `dene("...", f, { bas: 20003 * 86400000 })`, ertesi gün için `d.gunAtla()`.
- Etiket yazısında `[` renk kodu başlatır (oyunda da öyledir); köşeli parantezin kendisi `\[` ile, script içinde `"\\["` diye yazılır.
- `morph` kutusu canlıyı üç boyutlu çizer (`Sahne3b.portre`); `rotation` gerçekten çevirir. WebGL yoksa düz resme döner.
- Denetimde `d.pencere().yer(id).acik`: parça, onu saran kutular da sayılarak açık mı. Öğrencinin fonksiyonu yazıya çevrilirse (`String(f)`) kendi yazdığı kod çıkar.
- Panel adımında da çalışır: panel scriptinin açtığı pencerenin handler'ı aynı scriptte aranır (`mezuniyet-projesi`).
- `kontrol`: `"athena"` (oyuncuda Athena UI olsun, olmasın), `["athenaPaket", "Hileli: ses 9999", "slider", "ses", 9999]`.
- `data-p`: `ui/<id>`, listede `ui/<id>/<sıra>`, sayı kutusunda `ui/<id>/az` ve `cok`, `ui-kapat`, `ui-menu/<sıra>`, `ui-esya/<göz|bos>`, `paket/<sıra>`; tuvalde `ath/<id>`, `ath-kapat`, `athena`, `athenaPaket/<id>`.
- Denetimde pencere: `d.arayuz(kim, W, H)` (yoksa `null`) ve `d.pencere(kim, W, H)` (yoksa kalır): `yazilar, dugmeler, tasan, sifir, bildirim, cizim, guncelleme, bul(id), varMi(id), yer(id), yaziYeri(id), turden(tür), gorulur(id), binen(), sekilde(x, y, ustunde)`. İşler: `d.tikla(id, kim)` (basılamazsa `false`, nedeni `d.neden`), `d.doldur(id, değer, kim)`, `d.yazBirak` (gecikmesini beklemez), `d.noktayaTikla(id, x, y, tuş)`, `d.pencereTus(kod)`, `d.menuSec(id, eylem)`, `d.paket(veri, id, kim)`, `d.kapat(kim)`.
- Koyu panelli tuval açılınca ölçek küçülür: üstte Kapat düğmesine, altta sohbetin son iki satırına, sağda deftere yer kalır. `background(false)` tuval ekranı bütün kullanır. Sayıya çevrilemeyen değer (`"abc"`) taşıyan paketi mod atar, taklit de atar.
- Denetimde tuval: `d.tuval(kim)` ve `d.acikTuval(kim)`: `no, baslik, w, h, arka, kapanir, ogeler, yazilar, bul(id), varMi(id), yer(id), turden(tür), renkte(x, y), tasan(), binen()`. İşler: `d.tuvalBas(id)`, `d.tuvalKaydir(id, değer)`, `d.tuvalKapat()` (Esc; kapanmıyorsa `false`), `d.tuvalPaket(tür, id, değer)`.

Script yönetimi, sunucu ve güvenlik (kural `betik.js`, `olcum.js`, `guvenlik.js`, `sunucu.js`; panel `mpanel-betik.js`, `mpanel-sunucu.js`). Bütün alanların biçimi dosyaların başındadır: Denetim silinen dosyayı `d.k.sunucu.<ad>.silinen` listesinde görür. Kurulumda lisans dosyası olan sunucu, dosya silinse de anahtar ister.

- Panel kurulumu: `scripts` içinde `lib/cuzdan` gibi klasörlü adlar ve `require`; `betik` (script ayarları), `araclar: ["ayar", "kutuphane", "repl", "belge", "bul"]` (editörde görünen araçlar), `depolar` (script depoları), `log` (Loglar bölümündeki eski satırlar, `bolumler` içinde `logs` olmalı), `profil: {"yavas": 50}`, `kalabalikYeri: [x, z]`, `guvenlik` (`ben`: panele bakan kişi), `sunucu` (dosyalar, konsol; ilk sunucu oyunun dünyasıdır, `tur: "klasor"` ya da `"istemci"` olabilir).
- Ortam: `sunucuDefter`, `sureli: {"cift_xp": 600}` (oyuncunun süreli satırları, kalan saniye), `scriptAd` (kod adımındaki scriptin adı), `depolar`, `op: true` (`p.executeCommand` yetkiyle çalışır).
- `kontrol`: `sohbet` kod adımında da çizilir: `/mp state set ~ ad değer` gibi komutlar o dünyada işlenir, düz yazı scripti çalıştırmaz (onun için `tetik: "sohbet"`). `ileri:SANIYE` (saat ilerler), `kalabalik:N` (N oyuncu girer), `goz:Can` (Can'ın gördüğü panel), `sunucu` (sunucu bilgisayarı; `ac: sunucu` ile açık başlar).
- İşler: `repl:KOD`, `logsuz:{...}`, `kalabalik:N`, `profil:top:OYUNCU:SN`, `goz:Can`, `goz:Can:hayir`, `guvenliksekme:N`, `denetimsuz:ARANAN`, `sunucu:AD:baslat|durdur|konsol:KOMUT|kopyala:a>b|sil:yol|adlandir:a>b|yaz:yol=metin|cikar:zip!iç yol` (başka sunucuya kopyalamak: `a>canli!b`).
- Denetimde: `d.depo(ad)`, `d.depoYaz(ad, v)`, `d.repl(kod)`, `d.repller()`, `d.betikYaz(ad, kod)`, `d.scriptHatasi(ad, fonksiyon)`, `d.logSuz()`, `d.logGorunen()`, `d.yetkisi(ad, izin)`, `d.butunluk(script)`, `d.kalabalik(n)`, `d.profil(sn)`, `d.sure(tablo, /region/)`, `d.sunucuYap(iş)`, `d.dosya(sunucu, yol)`, `d.konsolda(sunucu, /.../)`; sunucunun hali `d.k.sunucu.AD` (`acik`, `bellek`, `ozellik`, `opler`, `oyuncular`).

Büyük alanlar, ışın, boyut, Java ve web (`toplu.js`, `isin.js`, `boyut.js`, `java.js`, `ag.js`; panelleri `mpanel-boyut.js`, `mpanel-ag.js`). Ortam alanlarının tam biçimi her dosyanın başındadır:

- `doldur`: köşeden köşeye dolu alan, `[["stonebrick", -3,64,6, 3,67,6]]`. `yuklu: 48`: oyunculara 48 bloktan uzak bölge yüklü değildir. Denetimde `d.say(id, x1,y1,z1, x2,y2,z2)`, `d.koy(id, x, y, z)`.
- `rayTrace` ışınları 3B ekranda çizgi olur: yeşil blok, kırmızı varlık, gri boş. Başka bir ek de çizebilir: `o.yay({ t: "cizgi", tur: "line", x, y, z, x2, y2, z2, renk, sure })`, kutu için `tur: "box"` (`cizgi.js`). Denetimde `d.bak(x, y, z)` oyuncuyu o noktaya baktırır.
- `boyutlar`: `{"zindan": {"kimlik": 7, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [...]}}`; `nerede`, `donus`: oyuncu orada başlar, dönüş yeri. Panel kurulumunda `dimensions`. Denetimde `d.boyut(kim)`, `d.boyutta(tur, ad)`, `d.ol(kim)`, `d.boyutBlok(ad, x, y, z)`.
- `Java.type` yalnız `java.js` `SINIF` listesindeki sınıfları verir, ötekiler için oyundaki hatayı. Ham nesnenin tanınan alanları da oradadır. `"java": {"adlar": "okunur"}`: geliştirme ortamının okunur adları.
- `http`: taklit web sunucusu, `{"izin": "kasaba.example.com", "cevap": {"https://kasaba.example.com/odul.json": {"durum": 200, "govde": {...}, "gecikme": 12}}}`. Gerçek ağa çıkılmaz; adreslerde yalnız `example.com` kullan. Panel kurulumunda ayarlar `"ayar": {"http_allowed_hosts": ""}`. `kontrol`: `mclib` (ayar ekranı), `web` (sunucuyu kapatır, açar). Denetimde `d.istekler("GET")`, `d.webKapat(true)`, `d.web(url, cevap)`.

## Taklit oyun

`../tema/bootcamp/taklit.js` Mappet'in kendisi değildir. Yeni bir yöntem kullanan ders yazarsan yöntemi oraya, Mappet kaynağındaki davranışıyla ekle. Eklenmemiş yöntemi kullanan öğrenci "gerçek Mappet'te var ama bu taklit oyun bilmiyor" mesajını görür.

Oyun ekranı birinci şahıstır: `sahne3b.js` bakmayı, yürümeyi ve vurmayı yönetir, `dunya3b.js` resmi çizer (WebGL2). 3B açılmayan cihazda `sahne.js` düz görünümü gösterir; denemek için ders adresine `?duz` ekle. Dokular `dunya3b.js` içinde kodla çizilir: Minecraft'ın dosyalarını koyma.

- Yeni blok ya da varlık: önce `taklit.js` (kural), sonra `dunya3b.js` (`BLOK`, `DOKU` ya da varlık gövdesi). `dunya3b.js` tanımadığını mor-siyah kareyle gösterir.
- Sol tık vurur ya da kırar, sağ tık `sagtik` tetikler ya da blok koyar, V görüşü değiştirir. `tetik: "oldur"` olan adımda canı 7'ye inen yaratığa vurmak ölüm tetikleyicisini çalıştırır.

- Kendi dosyasında duran ek: Web Worker'da `kap.js` içindeki `T.KUR` (dünya kurulunca), `T.EK[ad]` (ekrandan gelen iş), `T.ANLIK` (ekrana giden resim); sayfada `window.BootEk.push({ kur, anlik, olay, tikla, dugme, yaptir })` (`arayuz.js`, `ekler`). Dosya `isci.js`, `denetim.js` ve `bootcamp.py` `_cerceve` listesine eklenir.

## İlerleme haberleri

Sayfa her `kur` ve `sifirla` mesajında dünyaya yeni bir numara verir (`m.dunya`), `isci.js` aynı numarayı `anlik` ve `olaylar` ile geri yollar. Eski numaralı haber atılır: yoksa kapanan dünyanın son görüntüsü yeni dünyada oyuncunun yönünü çevirir.

Oyundaki gibi, `getBlock` ve `createBlockState` her çağrıda yeni kutu verir (hava dışında): `===` tutmaz, `isSame` gerekir. Kendini durmadan çağıran fonksiyon 1500. çağrıda `StackOverflowError` ile durur (`derleyici.js`, `DERINLIK`).

`arayuz.js` ilerlemeyi `localStorage` içinde `mappet-bootcamp` adıyla saklar (`adim: { slug: { no: 1 } }`) ve `document` üzerinde haber verir: `bootcamp:ilerledi` (`{ ders, no, dersBitti, seviyeBitti }`), `bootcamp:sifirlandi`. Kaydı dışarıdan değiştiren `bootcamp:kayit-degisti` gönderir; sayfa yeniden okur.

## Hangi ders yayında

Bir ders, `bootcamp/anlatim/<slug>.json` ve `yonetmen.js` depoda varsa açıktır. Yoksa haritada **Yakında** görünür, adresinde ders içeriği olmayan kısa bir sayfa durur, aramaya ve site haritasına girmez. Ayrı bir liste ya da ayar yoktur: anlatım dosyası `main`'e girince site bir sonraki üretimde dersi açar. Bu yüzden:

- `<slug>.json` ancak sesi, animasyonu ve denemesi bitmiş dersle birlikte eklenir ve müfredat sırasıyla gider.
- Kapalı ders varken seviye bitmiş sayılmaz, seviye rolü istenmez. Öğrencinin kaydı silinmez; ders açılınca kaldığı yerden sürer.
- Son açık dersin sonunda "Sıradaki ders yakında" yazar.
- Yerelde hepsini açmak için `uret.py --taslak-dersler`; yayında kullanılmaz.

## Sertifika

`bootcamp/sertifika.html` (`bootcamp.py` `_sertifika`, çizim `tema/bootcamp/sertifika.js`). Bütün dersler açık ve bitmişse açılır; "Kendi oyununda yap" listesi yalnız son derste şarttır. Ad ve tarih `localStorage` içinde `mappet-sertifika` adıyla durur, sunucuya gitmez. İmza Allura yazı tipidir; gerçek imza resmi gelirse `ciz` içindeki tek satır değişir.

## Sesli anlatım

Ayrı bir oynatıcı yoktur: sayfanın kendisi sesle birlikte dersi oynar. Dersin başındaki **Derse başla** düğmesi anlatımı başlatır; isteyen okuyarak ilerler. Adım numaraları ders dosyasındaki `##` sırasıdır; sırayı değiştirirsen anlatımı da güncelle.

- `yonetmen.js`: ses, zaman, altyazı, sanal fare ve öğrenciye verilen cevaplar. `ac(yuzey, { taban, ders, surum })` dışa verir, `{ basla(kisim), duraklat(), kapat() }` döner.
- `tema/bootcamp/yuzey.js`: yönetmenin dokunduğu tek yer. Gerçek editörü, oyunu ve denetimi açar.

| Yüz | İşi |
| --- | --- |
| `kok`, `tahta`, `cubuk` | Ders ekranı, kavram animasyonlarının kutusu, alttaki çubuk |
| `duzen(ad)` | Hangi parça büyük: `esit`, `oyun`, `kod`, `tahta`, `soru` |
| `adim(n, { kod, ortam })`, `simdiki()`, `adimSayisi`, `bilgi(n)` | Adımı ekrana getirir; ikinci değer yalnız gösteride geçerlidir |
| `gosteri(true/false)` | Gösteri kipi: editör ve oyun kapanır, taslak ve ilerleme korunur |
| `ed.ayarla, deger, odak, imlec, yaz, sil, yer, isaretle` | Odak almadan yazma, satırın ya da metnin yeri |
| `calistir()`, `olay({ tur, yazi })` | Düğmeyle aynı yol; sonuç Promise ile döner |
| `kamera(f)`, `yer(ne)` | Kamerayı yönetme, ekranda bir şeyin yeri |
| `ustunde(yol)` | Fare pencerede o parçanın üstünde duruyormuş gibi: `hoverOnly` şekil parlar, ipucu çıkar, `hover` canlanır. `ustunde(null)` bırakır |
| `panel.ac(yol)`, `kapat()`, `bas(yol)`, `yaz(yol, metin)`, `sec(yol, deger)`, `editor()` | Panel dersinde panelin düğme ve alanları; yeri `yer({ panel: yol })`. Yollar `data-p` değerleridir: `bolum/scripts`, `+`, `ad`, `tamam`, `kayit/merhaba`, `kaydet`, `calistir`, `tetik/sag`, `blok+`, `tur/sound`, `alan/ses`, `bitti`, `kapat` |
| `panel.goster(yol)` | Parçayı görünür yere getirir. Düğüm grafiğinde grafik kayar (`dugum/5`, `cikis/5`), başka yerde sayfa |
| `gec(n)`, `hatirla(o)`, `hatirlanan()`, `cik()` | Adımı bitmiş sayma, kalınan yer, dersten çıkma |
| `dinle(f)` | `yazdi`, `calisti`, `sonuc`, `cevap`, `devam`, `adim`, `oyunda`, `dokundu` |

`sonuc` olayı `{ gecti, hata, denetim, sohbet, ayni, benzer, degismedi }` taşır. `hata.cins` hatanın cinsidir (`tirnak`, `parantez`, `buyuk-kucuk`...), liste `yuzey.js` başındadır.
