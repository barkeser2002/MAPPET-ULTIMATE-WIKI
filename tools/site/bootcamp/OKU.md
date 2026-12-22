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
- `"konum": [x, z]` oyuncunun başladığı yer, `"defterGoster": true` defteri ekranda tutar. Renkli blok: `["wool", x, y, z, 14]`.
- Dünya blokları (`blocks`): `trigger`, `region`, `emitter`, `condition_model`. Alanları `tema/bootcamp/bolge.js` başındadır. Koşullar: `{ "kip": "kosul", "bloklar": [...] }` ya da `{ "kip": "ifade", "ifade": "..." }`; blok türleri `kosul.js` ve `mpanel-dunya.js` içinde. İfade hesabı gerçek McLib motoruyla karşılaştırıldı.
- NPC kaydı: `"npcs": { "ayla": { "durumlar": { "default": { "morph": "...", "yenilmez": true, "etkilesim": [...] } } } }`. Yazılmayan alanlar `kayit.js` içindeki `HAL` değerlerini alır; bütün alan adları oradadır. Dünyadakiler: `"canlilar": [{ "npc": "ayla", "x": 0.5, "z": 5.5, "hal": {...} }]`; `hal` yazılmazsa panelden kopyalanır. NPC aracının seçimi: `"arac": { "npc": "ayla", "durum": "default" }`.
- Diyalog: `"dialogues": { "demirci": { "ana": 1, "dugum": [{ "no": 1, "tur": "tepki", "x": 0, "y": 0, "metin": "..." }], "bag": [[1, 2]] } }`. Düğüm türleri ve alanları `kayit.js` `DUGUM` içinde; `bag` sırası çocukların sırasıdır.
- `kurulum` ilk hal (JSON), `adimlar` çözümün insan için yazılmış hali.
- `cozum`, `baska`, `yanlis` kurulumu değiştiren koddur: `k` kurulum, `yap("komut:/mp ...")` öğrencinin yaptığı işi ekler. İşler: `komut:/...`, `sohbet:...`, `calistir:ad`, `f6:ad`, `blok:sag`, `blok:sol`, `esya:sag`, `giris`, `bolge:gir:N`, `bolge:cik:N`, `bolge:itti:N`, `durum:~ad=değer` (panelden sunucuya yazılan durum; `~` yoksa oyuncuya).
- `denetim` içinde: `d.k` kurulum, `d.script(ad, fonksiyon)`, `d.blokaTikla("sag", n)`, `d.is({ tur: "esya" })`, `d.yapti(/^komut:.../)`, `d.komutlar()` (öğrencinin komutlarını boş dünyada yeniden çalıştırır), `d.puan(ad, sunucu)`, `d.durum(ad, false)` (oyuncunun satırı; ikinci değer yoksa sunucunun; satır yoksa `null`), `d.git(x, z)` (yürütür), `d.gece()`, `d.bolgede(x, z, n)`, `d.kapiAcik(x, y, z)`, `d.gorunum(n)` (n. koşullu modelin gösterdiği morph).
- NPC ve diyalog işleri: `cagir:muhafiz` (çözümde yazılınca NPC'yi gerçekten koyar), `npc:konus:ayla`, `npc:oldu:haydut`, `npc:dogdu:haydut`, `arac:koy:ayla`, `arac:sil:ayla`, `arac:duzenle:ayla`, `yanit:demirci:2` (düğümün `no` değeri), `konusma:kapandi:demirci`.
- NPC ve diyalog denetimi: `d.npc(id, n)`, `d.npcler(id)`, `d.npcHal(id, durum)` (paneldeki kayıt), `d.tazeNpc(id)` (eskisini kaldırıp panelden yenisini doğurur), `d.konus(id)`, `d.vur(v, n)`, `d.diyalog(id)`, `d.konusma()` (`{ metin, yanitlar }` ya da `null`), `d.yanitla("yanıtın bir parçası")`, `d.oyuncudaki("iron_sword")`, `d.ver("tripwire_hook")`.
- Görev, fraksiyon, üretim kayıtları: `quests`, `chains`, `factions`, `crafting`; bütün alan adları ve ilk değerleri `kayit.js` içinde (`K.gorev`, `K.HEDEF`, `K.zincir`, `K.fraksiyon`, `K.masa`, `K.TARIF`). Kurulumda `"gorevler": ["koruyucu"]` oyuncunun elinde başlayan görevlerdir. Oyuncunun puanı ve bitirdiği görevler defterdedir: `"defter": { "factions.koylu": 90, "quests.koruyucu": 1 }` (ortamda).
- Bu konunun düğmeleri: `vur` (yakındaki canavara), `canavar` (iki zombi, iki iskelet çağırır; yeri `"canavarYeri": [x, z]`), `gunluk` (J). `"canavar": "hafif"` canavarların vuruşunu 1 yapar. `koy` her NPC için ayrı da yazılır: `"koy": { "muhafiz": [-4.5, 9.5], "haydut": [5.5, 9.5] }`.
- İşler: `gorev:alindi:ID`, `gorev:bitti:ID`, `gorev:birakildi:ID`, `gunluk`, `masa:acildi:ID`, `uretildi:MASA:Tarif başlığı`.
- Denetimi: `d.gorevAl(id)`, `d.gorev(id)` (`{ tamam, hedefler: [{ n, cok }] }` ya da `null`), `d.oldurt("zombie", 3)`, `d.oldurt("mappet:npc", 1, "haydut")`, `d.topla("bone", 5)` (yerden alır; `d.ver` "Anında" görevlere baktırmaz), `d.zincir(id, kisi)` (`["koruyucu:sunulur"]`), `d.gorevDugme(id)` (açık diyalogdaki Kabul et ya da Tamamla), `d.sistem.gorevVer(d.oyuncu, id)` (teslim), `d.taraf(id)`, `d.tarafPuani(id)`, `d.masa(id)`, `d.uret(no ya da başlık)`, `d.bosalt()`, `d.verAdli(id, ad, n)`.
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

## Ortam

`can, enCok, aclik, seviye, egil, kos, suda, yaw, pitch, elde, esyalar, oyuncular, varliklar, bloklar, defter, zaman, yagmur` dünyayı kurar.

- Eşya: `"stick"`, `["apple", 3]` ya da `{"id": "tripwire_hook", "n": 1, "ad": "§6Anahtar", "lore": ["..."], "etiket": "{kapi:\"zindan\"}"}`
- `varliklar`: `[["zombie", 3, 1.5], ["cow", -2, 2, {"can": 5, "ad": "Sarı"}]]` (tür, x, z)
- `bloklar`: `[["stonebrick", 0, 64, -2]]`; oyuncu x 0.5, y 64, z 0.5 noktasında, altı çimen (y 63)

Sayfaya özel olanlar:

- `tetik`: `calistir` (varsayılan), `sagtik`, `giris`, `konsol`, `vurus` (zombi oyuncuya), `oldur` (oyuncu yaratığa; türü `oldur` ile, yoksa zombi), `sohbet` (`mesaj` ile örnek yazı)
- `kontrol`: oyunun altında çıkacak ayarlar: `can, aclik, seviye, egil, kos, yagmur, gece, yaw, pitch, ilerlet` (1 dakika), `gun` (ertesi gün)
- `defterGoster`: state defterini gösterir
- `yon`: oyuncunun baktığı yönü yerde okla gösterir

## Taklit oyun

`../tema/bootcamp/taklit.js` Mappet'in kendisi değildir. Yeni bir yöntem kullanan ders yazarsan yöntemi oraya, Mappet kaynağındaki davranışıyla ekle. Eklenmemiş yöntemi kullanan öğrenci "gerçek Mappet'te var ama bu taklit oyun bilmiyor" mesajını görür.

Oyun ekranı birinci şahıstır: `sahne3b.js` bakmayı, yürümeyi ve vurmayı yönetir, `dunya3b.js` resmi çizer (WebGL2). 3B açılmayan cihazda `sahne.js` düz görünümü gösterir; denemek için ders adresine `?duz` ekle. Dokular `dunya3b.js` içinde kodla çizilir: Minecraft'ın dosyalarını koyma.

- Yeni blok ya da varlık: önce `taklit.js` (kural), sonra `dunya3b.js` (`BLOK`, `DOKU` ya da varlık gövdesi). `dunya3b.js` tanımadığını mor-siyah kareyle gösterir.
- Sol tık vurur ya da kırar, sağ tık `sagtik` tetikler ya da blok koyar, V görüşü değiştirir. `tetik: "oldur"` olan adımda canı 7'ye inen yaratığa vurmak ölüm tetikleyicisini çalıştırır.

## İlerleme haberleri

`arayuz.js` ilerlemeyi `localStorage` içinde `mappet-bootcamp` adıyla saklar (`adim: { slug: { no: 1 } }`) ve `document` üzerinde haber verir: `bootcamp:ilerledi` (`{ ders, no, dersBitti, seviyeBitti }`), `bootcamp:sifirlandi`. Kaydı dışarıdan değiştiren `bootcamp:kayit-degisti` gönderir; sayfa yeniden okur.

## Hangi ders yayında

Bir ders, `bootcamp/anlatim/<slug>.json` ve `yonetmen.js` depoda varsa açıktır. Yoksa haritada **Yakında** görünür, adresinde ders içeriği olmayan kısa bir sayfa durur, aramaya ve site haritasına girmez. Ayrı bir liste ya da ayar yoktur: anlatım dosyası `main`'e girince site bir sonraki üretimde dersi açar. Bu yüzden:

- `<slug>.json` ancak sesi, animasyonu ve denemesi bitmiş dersle birlikte eklenir ve müfredat sırasıyla gider.
- Kapalı ders varken seviye bitmiş sayılmaz, seviye rolü istenmez. Öğrencinin kaydı silinmez; ders açılınca kaldığı yerden sürer.
- Son açık dersin sonunda "Sıradaki ders yakında" yazar.
- Yerelde hepsini açmak için `uret.py --taslak-dersler`; yayında kullanılmaz.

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
| `panel.ac(yol)`, `kapat()`, `bas(yol)`, `yaz(yol, metin)`, `sec(yol, deger)`, `editor()` | Panel dersinde panelin düğme ve alanları; yeri `yer({ panel: yol })`. Yollar `data-p` değerleridir: `bolum/scripts`, `+`, `ad`, `tamam`, `kayit/merhaba`, `kaydet`, `calistir`, `tetik/sag`, `blok+`, `tur/sound`, `alan/ses`, `bitti`, `kapat` |
| `gec(n)`, `hatirla(o)`, `hatirlanan()`, `cik()` | Adımı bitmiş sayma, kalınan yer, dersten çıkma |
| `dinle(f)` | `yazdi`, `calisti`, `sonuc`, `cevap`, `devam`, `adim`, `oyunda`, `dokundu` |

`sonuc` olayı `{ gecti, hata, denetim, sohbet, ayni, benzer, degismedi }` taşır. `hata.cins` hatanın cinsidir (`tirnak`, `parantez`, `buyuk-kucuk`...), liste `yuzey.js` başındadır.
