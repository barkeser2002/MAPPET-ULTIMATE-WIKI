# Olay düğümleri: kod yazmadan sandık
slug: olay-dugumleri
seviye: zor
bolum: Olay ve fonksiyon düğümleri
sure: 15
simge: lever
ozet: Bir kez ödül veren sandık, bu kez tek satır kod yazmadan: koşul, durum, bekleme ve iptal kutularıyla.
hedef: Olaylar bölümünde düğümleri bağlayarak akış kuracak, onu sandığa takacak, düğüm ile script arasında doğru olanı seçeceksin.

Diyalog kurarken kutuları birbirine bağlamıştın. Konuşma dışındaki işler için de aynı düzenleyici var: panelde **Olaylar**.

Bir olay, metro haritası gibidir. Tren giriş durağından kalkar, hatların ayrıldığı yerde koşula bakıp bir yolu seçer, her durakta bir iş yapar.

Bu derste oyunun üst köşesinde küçük bir harita göreceksin: çalışan düğüm sırayla yanar. Gerçek oyunda böyle bir harita yok, burada akışı gözünle izle diye koyduk.

## Tek duraklı hat
bravo: Olay çalıştı: komut yazıldı, altın geldi. Kod yok.
bolumler: events
ac: events
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [], "kontrol": ["sohbet"]}

**Komut** düğümü bir Minecraft ya da Mappet komutu çalıştırır. İçindeki `@s`, olayı başlatan oyuncudur. Komut oyuncunun değil Mappet'in yetkisiyle çalışır; sıradan oyuncu `/give` yazamaz ama olay ona eşya verebilir.

Diyalogda olduğu gibi bir düğüm **giriş** işareti taşımalı. Yoksa olay hiç başlamaz.

```kurulum
{"events": {}}
```

```gorev
`odul` adında bir olay oluştur. Tek düğümü 5 altın külçesi versin: **Komut** düğümü, içinde `give @s gold_ingot 5`. Sonra **Olayı tetikle** ile çalıştır.
```

```adimlar
1. **+** düğmesi, ad `odul`, **Tamam**.
2. **Düğüm ekle...**, **Komut**. Komut kutusu: `give @s gold_ingot 5`
3. **Giriş düğümü yap**.
4. **▶ Olayı tetikle**. Bu düğme senin adına `/mp event trigger @p odul` yazar; komutu sohbete elle de yazabilirsin.
```

```cozum
k.events = { odul: { ana: 1, dugum: [{ no: 1, tur: "komut", x: 180, y: 20, komut: "give @s gold_ingot 5" }], bag: [] } };
yap("komut:/mp event trigger @p odul");
```

```ipucu
Sohbette "olay boş (giriş düğümü yok)" yazıyorsa düğümü seç, **Giriş düğümü yap**'a bas.
```

```denetim
dene("odul olayı var ve girişi işaretli", function (d) { var g = d.grafik("events", "odul"); d.olsun(g, "odul adında bir olay yok."); d.olsun(g.dugum.length, "Olay boş. Düğüm ekle... ile bir Komut koy."); d.olsun(g.dugum.some(function (x) { return x.no === g.ana; }), "Giriş düğümü işaretlenmemiş. Düğümü seçip Giriş düğümü yap'a bas."); });
dene("Olay 5 altın veriyor", function (d) { d.olsun(d.grafik("events", "odul"), "Önce odul olayını oluştur."); d.olayCalistir("odul"); d.olsun(d.esya("gold_ingot") === 5, "Olay çalışınca " + d.esya("gold_ingot") + " altın geldi, 5 bekleniyordu. Komut: give @s gold_ingot 5"); });
dene("Olayı çalıştırdın", function (d) { d.olsun(d.yapti(/^komut:\/?mp event trigger \S+ odul/), "▶ Olayı tetikle düğmesine bas ya da /mp event trigger @p odul yaz."); });
```

```yanlis
k.events = { odul: { ana: null, dugum: [{ no: 1, tur: "komut", x: 180, y: 20, komut: "give @s gold_ingot 5" }], bag: [] } };
yap("komut:/mp event trigger @p odul");
```

```yanlis
k.events = { odul: { ana: 1, dugum: [{ no: 1, tur: "komut", x: 180, y: 20, komut: "give @s altin 5" }], bag: [] } };
yap("komut:/mp event trigger @p odul");
```

## Önce söz, sonra ödül
bravo: Haritada sıra görünüyor: önce üstteki, sonra altındakiler, bağlandıkları sırayla.
bolumler: events
ac: events/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [], "kontrol": ["sohbet"]}

Kurallar kısa:

- Akış girişten başlar, **yukarıdan aşağı** iner.
- Bir düğümün altında birden çok kutu varsa hepsi çalışır, **bağladığın sırayla**. **C** tuşu (**Sırala**) o sırayı soldan sağa yapar.
- **Komut başarısız olursa altındaki hiçbir şey çalışmaz.** Yanlış yazılmış bir eşya adı kolu sessizce keser.

**Tetikleyici** düğümünün içinde bildiğin tetikleyici listesi var: ses, eşya, durum, script.

Oyuncuya yazı göstermenin komutu `tellraw`'dır. Metin süslü parantez içinde yazılır.

```kurulum
{"events": {"odul": {"ana": 1, "dugum": [{"no": 1, "tur": "komut", "x": 180, "y": 20, "komut": "give @s gold_ingot 5"}], "bag": []}}}
```

```gorev
Olay önce `Sandık açılıyor...` yazsın (Komut: `tellraw @s {"text":"Sandık açılıyor..."}`), sonra altını versin, en son sandık sesi çalsın.
```

```adimlar
1. Bir **Komut** ekle: `tellraw @s {"text":"Sandık açılıyor..."}` ve onu **Giriş düğümü yap**.
2. Onun altındaki yuvarlağa bas, sonra altın veren kutuya bas.
3. Bir **Tetikleyici** ekle. **Tetikleyicileri düzenle...**, **+**, **Ses olayı**: `block.chest.open`, **Tamam**.
4. Yine ilk kutunun yuvarlağından ses kutusuna bağla. Ok uçlarındaki 1 ve 2 sırayı gösterir.
5. **▶ Olayı tetikle** ve köşedeki haritaya bak.
```

```cozum
var g = k.events.odul;
g.dugum[0].x = 60; g.dugum[0].y = 130;
g.dugum.push({ no: 2, tur: "komut", x: 180, y: 20, komut: "tellraw @s {\"text\":\"Sandık açılıyor...\"}" }, { no: 3, tur: "tetik", x: 300, y: 130, tetik: [{ tur: "sound", siklik: 1, ses: "block.chest.open", hedef: "global" }] });
g.bag.push([2, 1], [2, 3]); g.ana = 2;
yap("komut:/mp event trigger @p odul");
```

```baska
var g = k.events.odul;
g.dugum[0].y = 130;
g.dugum.push({ no: 2, tur: "komut", x: 180, y: 20, komut: "tellraw @s {\"text\":\"Sandık açılıyor...\"}" }, { no: 3, tur: "tetik", x: 180, y: 240, tetik: [{ tur: "sound", siklik: 1, ses: "block.chest.open", hedef: "global" }] });
g.bag.push([2, 1], [1, 3]); g.ana = 2;
yap("komut:/mp event trigger @p odul");
```

```ipucu
Yazı çıkıyor ama altın gelmiyorsa bağ yoktur. Hiçbiri çıkmıyorsa `tellraw` satırındaki tırnakları say: iki tane `text` için, iki tane yazı için.
```

```denetim
dene("Yazı çıkıyor", function (d) { d.olayCalistir("odul"); d.olsun(d.gordu("sandik aciliyor"), "Sohbette Sandık açılıyor... yazmadı. Yazan Komut giriş düğümü mü, tırnakları tam mı?"); });
dene("Altın geliyor", function (d) { d.olayCalistir("odul"); d.olsun(d.esya("gold_ingot") === 5, "Olaydan " + d.esya("gold_ingot") + " altın geldi, 5 bekleniyordu. Altın kutusu akışa bağlı mı?"); });
dene("Önce yazı, sonra altın, sonra ses", function (d) { d.olayCalistir("odul"); var l = d.ortam.olaylar.filter(function (e) { return e.t === "komut" && !/^mp /.test(e.yazi) || e.t === "ses"; }).map(function (e) { return e.t === "ses" ? "ses" : e.yazi.split(" ")[0]; }), a = l.indexOf("tellraw"), b = l.indexOf("give"), s = l.indexOf("ses"); d.olsun(s >= 0 || !d.grafik("events", "odul").dugum.some(function (x) { return (x.tetik || []).some(function (t) { return t.tur === "sound" && !t.ses; }); }), "Ses olayı düğümde duruyor ama sesi seçilmemiş. O kutuda \"(seçilmedi)\" yazan listeden block.chest.open sesini seç."); d.olsun(s >= 0, "Ses çalmadı. Tetikleyici düğümünün içine Ses olayı koy ve onu bağla."); d.olsun(a >= 0 && a < b, "Altın yazıdan önce geldi. Yazan düğüm giriş olmalı."); d.olsun(b < s, "Ses altından önce çaldı. Önce altını, sonra sesi bağla ya da sesi sağa al ve Sırala'ya bas."); });
dene("Olayı çalıştırdın", function (d) { d.olsun(d.yapti(/^komut:\/?mp event trigger \S+ odul/), "▶ Olayı tetikle düğmesine bas."); });
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 2, tur: "komut", x: 180, y: 130, komut: "tellraw @s {\"text\":\"Sandık açılıyor...\"}" }, { no: 3, tur: "tetik", x: 180, y: 240, tetik: [{ tur: "sound", siklik: 1, ses: "block.chest.open", hedef: "global" }] });
g.bag.push([1, 2], [2, 3]);
yap("komut:/mp event trigger @p odul");
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 2, tur: "komut", x: 180, y: 20, komut: "tellraw @s {text:Sandık açılıyor...}" }, { no: 3, tur: "tetik", x: 180, y: 240, tetik: [{ tur: "sound", siklik: 1, ses: "block.chest.open", hedef: "global" }] });
g.bag.push([2, 1], [2, 3]); g.ana = 2;
yap("komut:/mp event trigger @p odul");
```

## Yol ayrımı
bravo: İki yol, tek soru. Birinci çıkış evet, ikinci çıkış hayır.
bolumler: events
ac: events/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [], "kontrol": ["sohbet"]}

Oyuncu sandığı daha önce açtı mı? Bunu **Koşul** düğümü sorar.

Koşul normalde bir kapı gibidir: evetse altındaki her şey çalışır, hayırsa hiçbiri. **İkili** kutusunu işaretlersen yol ayrımına döner:

- **Birinci** bağladığın kutu **evet** dalıdır.
- **İkinci** bağladığın kutu **hayır** dalıdır.

En sık yapılan hata bu ikisini ters bağlamaktır: sandık ilk gelene "boş" der, ikinci gelene ödül yağdırır. Okun ucundaki 1 ve 2'ye bak.

```kurulum
{"events": {"odul": {"ana": null, "dugum": [{"no": 3, "tur": "komut", "x": 10, "y": 130, "komut": "tellraw @s {\"text\":\"Sandık boş.\"}"}, {"no": 2, "tur": "komut", "x": 170, "y": 130, "komut": "give @s gold_ingot 5"}], "bag": []}}}
```

```gorev
Soru: oyuncunun (hedef **Özne**) `sandik` durumu 1 ya da daha büyük mü? **Evet** ise "Sandık boş." yazsın, **hayır** ise altın versin.
```

```adimlar
1. Bir **Koşul** ekle, **Giriş düğümü yap**.
2. Koşul alanından **Durum** bloğu ekle: anahtar `sandik`, karşılaştırma `>=`, değer `1`, hedef **Özne**.
3. **İkili** kutusunu işaretle.
4. Koşul'un yuvarlağından önce **Sandık boş.** kutusuna, sonra altın kutusuna bağla.
5. **▶ Olayı tetikle**. Sonra sohbete `/mp state set @s sandik 1` yaz ve yeniden tetikle.
```

```cozum
var g = k.events.odul;
g.dugum.push({ no: 1, tur: "kosul", x: 90, y: 20, ikili: true, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "state", degil: false, veya: false, id: "sandik", kiyas: ">=", deger: 1, metin: "", hedef: "subject" }] } });
g.bag.push([1, 3], [1, 2]); g.ana = 1;
yap("komut:/mp event trigger @p odul");
```

```baska
var g = k.events.odul;
g.dugum.push({ no: 1, tur: "kosul", x: 90, y: 20, ikili: true, kosul: { kip: "ifade", bloklar: [], ifade: "state(\"sandik\", subject) < 1" } });
g.bag.push([1, 2], [1, 3]); g.ana = 1;
yap("komut:/mp event trigger @p odul");
```

```ipucu
Ters bağladıysan iki yol var: Koşul'u seçip **U** ile bağları kaldırıp yeniden bağla ya da kutuların yerini değiştirip **Sırala**'ya bas.
```

```denetim
dene("İlk gelen altın alıyor", function (d) { d.olayCalistir("odul"); d.olsun(d.grafik("events", "odul").ana !== null, "Giriş düğümü işaretlenmemiş. Koşul'u seçip Giriş düğümü yap'a bas."); d.olsun(!d.gordu("sandik bos"), "Sandığı hiç açmamış oyuncuya \"Sandık boş.\" yazıldı. " + (d.esya("gold_ingot") ? "İki dal da çalıştı: İkili kutusu işaretli mi?" : "Dallar ters bağlı olabilir.")); d.olsun(d.esya("gold_ingot") === 5, "İlk gelen oyuncuya " + d.esya("gold_ingot") + " altın geldi, 5 bekleniyordu."); });
dene("Açmış olana boş diyor", function (d) { d.oyuncu.getStates().setNumber("sandik", 1); d.olayCalistir("odul"); d.olsun(!d.esya("gold_ingot"), "sandik durumu 1 olan oyuncuya yine altın geldi. " + (d.gordu("sandik bos") ? "İki dal da çalıştı: İkili kutusu işaretli mi?" : "Dallar ters bağlı olabilir.")); d.olsun(d.gordu("sandik bos"), "sandik durumu 1 iken Sandık boş. yazmadı."); });
dene("Olayı çalıştırdın", function (d) { d.olsun(d.yapti(/^komut:\/?mp event trigger \S+ odul/), "▶ Olayı tetikle düğmesine bas."); });
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 1, tur: "kosul", x: 90, y: 20, ikili: true, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "state", degil: false, veya: false, id: "sandik", kiyas: ">=", deger: 1, metin: "", hedef: "subject" }] } });
g.bag.push([1, 2], [1, 3]); g.ana = 1;
yap("komut:/mp event trigger @p odul");
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 1, tur: "kosul", x: 90, y: 20, ikili: false, kosul: { kip: "kosul", ifade: "", bloklar: [{ tur: "state", degil: false, veya: false, id: "sandik", kiyas: ">=", deger: 1, metin: "", hedef: "subject" }] } });
g.bag.push([1, 3], [1, 2]); g.ana = 1;
yap("komut:/mp event trigger @p odul");
```

## Hatırlasın
bravo: Bir kez veren ödül sandığı hazır. Her oyuncunun kendi hakkı var.
bolumler: events
ac: events/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [], "kontrol": ["sohbet"], "defterGoster": true}

Olay soruyor ama cevabı kimse yazmıyor, o yüzden her basışta altın geliyor. Durumu yazan iş, **Tetikleyici** düğümünün içindeki **Durum** bloğudur.

Hedefi **Özne** yap. **Genel** kalırsa durum sunucunun defterine yazılır; Koşul ise oyuncunun defterine bakıyor, ikisi birbirini hiç görmez.

```kurulum
{"events": {"odul": {"ana": 1, "dugum": [{"no": 1, "tur": "kosul", "x": 90, "y": 20, "ikili": true, "kosul": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "sandik", "kiyas": ">=", "deger": 1, "metin": "", "hedef": "subject"}]}}, {"no": 3, "tur": "komut", "x": 10, "y": 130, "komut": "tellraw @s {\"text\":\"Sandık boş.\"}"}, {"no": 2, "tur": "komut", "x": 170, "y": 130, "komut": "give @s gold_ingot 5"}], "bag": [[1, 3], [1, 2]]}}}
```

```gorev
Bir kez veren ödül sandığını tamamla: altın alan oyuncunun (hedef **Özne**) `sandik` durumu 1 olsun. İki kez tetikle.
```

```adimlar
1. Bir **Tetikleyici** ekle. İçine **Durum** bloğu: İşlem **Ayarla**, anahtar `sandik`, değer `1`, hedef **Özne**.
2. Altın veren kutunun yuvarlağından bu kutuya bağla.
3. **▶ Olayı tetikle**'ye iki kez bas. İkincide "Sandık boş." yazmalı.
```

```cozum
var g = k.events.odul;
g.dugum.push({ no: 4, tur: "tetik", x: 170, y: 240, tetik: [{ tur: "state", siklik: 1, mod: "ayarla", anahtar: "sandik", deger: "1", hedef: "subject" }] });
g.bag.push([2, 4]);
yap("komut:/mp event trigger @p odul"); yap("komut:/mp event trigger @p odul");
```

```baska
var g = k.events.odul;
g.dugum.push({ no: 4, tur: "komut", x: 170, y: 240, komut: "mp state set @s sandik 1" });
g.bag.push([2, 4]);
yap("komut:/mp event trigger @p odul"); yap("komut:/mp event trigger @p odul");
```

```ipucu
Durum yazıldı mı, köşedeki defterde görürsün. Oyunda aynı soruyu `/mp state print @s` yanıtlar.
```

```denetim
dene("Üç basış, 5 altın", function (d) { d.olayCalistir("odul"); d.olayCalistir("odul"); d.olayCalistir("odul"); d.olsun(d.esya("gold_ingot") === 5, "Üç kez tetiklenince " + d.esya("gold_ingot") + " altın geldi, 5 bekleniyordu. " + (d.durum("sandik", true) !== null ? "Durum sunucunun defterine yazılmış; hedefi Özne yap." : "Altın dalında durum yazan kutu bağlı mı?")); d.olsun(d.gordu("sandik bos"), "İkinci basışta Sandık boş. yazmadı."); });
dene("Durum oyuncunun defterinde", function (d) { d.olayCalistir("odul"); d.olsun(d.puan("sandik") === 1, "Oyuncunun sandik durumu " + d.puan("sandik") + ", 1 bekleniyordu."); });
dene("Ece kendi hakkını alıyor", function (d) { var e = d.baskasi("Ece", 2, 64, 2); d.olayCalistir("odul"); d.is({ tur: "komut", yazi: "/mp event trigger Ece odul" }); var n = e._.env._.y.reduce(function (t, x) { return t + (x && x._.id === "gold_ingot" ? x._.n : 0); }, 0); d.olsun(n === 5, "Sen aldıktan sonra Ece'ye " + n + " altın geldi. Durum herkes için ortak yazılıyor olabilir."); });
dene("İki kez çalıştırdın", function (d) { d.olsun((d.k.yapilan || []).filter(function (y) { return /mp event trigger \S+ odul/.test(y); }).length >= 2, "▶ Olayı tetikle'ye iki kez bas; ikincide ne yazdığına bak."); });
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 4, tur: "tetik", x: 170, y: 240, tetik: [{ tur: "state", siklik: 1, mod: "ayarla", anahtar: "sandik", deger: "1", hedef: "global" }] });
g.bag.push([2, 4]);
yap("komut:/mp event trigger @p odul"); yap("komut:/mp event trigger @p odul");
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 4, tur: "tetik", x: 10, y: 240, tetik: [{ tur: "state", siklik: 1, mod: "ayarla", anahtar: "sandik", deger: "1", hedef: "subject" }] });
g.bag.push([3, 4]);
yap("komut:/mp event trigger @p odul"); yap("komut:/mp event trigger @p odul");
```

## Sandığa bağla
bravo: Sandığa basan alıyor, yere basan almıyor. Artık komut yazan yok.
bolumler: events, settings
ac: events/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2}], "kontrol": ["tikla:0,64,4:Sandığa sağ tıkla", "tikla:2,63,3:Yere sağ tıkla", "sohbet"], "defterGoster": true}

Hazır bir olayı çağıran tetikleyici bloğunun adı da **Olay**'dır. Tetikleyici olan her yere konur: bir bölgenin girişine, scriptli eşyaya, NPC'ye. Sandık için **Sunucu ayarları**'ndaki **Blok: oyuncu etkileşime girdi** uygundur.

**Tuzak:** bu tetikleyici dünyadaki **her** bloğa sağ tıklayınca çalışır. Kapıya basan da ödül almasın diye olayın en başına "burası mı?" sorusu gerekir.

Tıklanan yer `x`, `y`, `z` adıyla gelir. Koşul alanındaki **İfade** kipinde bu adları doğrudan yazarsın. Sandık `x = 0`, `z = 4` noktasında.

```kurulum
{"events": {"odul": {"ana": 1, "dugum": [{"no": 1, "tur": "kosul", "x": 90, "y": 110, "ikili": true, "kosul": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "sandik", "kiyas": ">=", "deger": 1, "metin": "", "hedef": "subject"}]}}, {"no": 3, "tur": "komut", "x": 10, "y": 210, "komut": "tellraw @s {\"text\":\"Sandık boş.\"}"}, {"no": 4, "tur": "tetik", "x": 170, "y": 210, "tetik": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "sandik", "deger": "1", "hedef": "subject"}], "ozel": "", "iptal": false, "ikili": false}, {"no": 2, "tur": "komut", "x": 170, "y": 310, "komut": "give @s gold_ingot 5"}], "bag": [[1, 3], [1, 4], [4, 2]]}}, "settings": {}}
```

```gorev
Olayı sandığa bağla: **Sunucu ayarları**, **Blok: oyuncu etkileşime girdi** satırına bir **Olay** bloğu koy, `odul`ü seç. Olay yalnız `x == 0 && z == 4` iken çalışsın. Sandığa sağ tıkla, sonra yere sağ tıkla.
```

```adimlar
1. **odul** olayına bir **Koşul** ekle, **Giriş düğümü yap**. Koşulu **İfade** kipine çevir: `x == 0 && z == 4`. **İkili** kapalı kalsın.
2. Yeni kutudan eski girişe (Durum soran Koşul'a) bağla.
3. **Sunucu ayarları**, **Blok: oyuncu etkileşime girdi**. **Olay** bloğu ekle, listeden **odul**'ü seç, **Tamam**.
4. **Kapat**, sonra **Sandığa sağ tıkla** ve **Yere sağ tıkla**.
```

```cozum
var g = k.events.odul;
g.dugum.push({ no: 5, tur: "kosul", x: 90, y: 10, ikili: false, kosul: { kip: "ifade", bloklar: [], ifade: "x == 0 && z == 4" } });
g.bag.push([5, 1]); g.ana = 5;
k.settings.block_interact = [{ tur: "event", siklik: 1, ad: "odul", ozel: "" }];
yap("tikla:0,64,4");
```

```ipucu
Yeni kutu giriş oldu ama hiçbir şey çalışmıyorsa altı boştur: yuvarlağından eski Koşul'a bağla.
```

```ipucu
İki koşulu karıştırma. Üstteki kapıdır, yanlış yerse akış orada biter; **İkili** istemez. Alttaki yol ayrımıdır, **İkili** ister.
```

```denetim
dene("Sandığa tıklayınca altın geliyor", function (d) { var l = (d.k.settings || {}).block_interact || []; d.olsun(l.some(function (t) { return t.tur === "event" && t.ad === "odul"; }), "Blok: oyuncu etkileşime girdi listesinde odul'ü seçmiş bir Olay bloğu yok."); d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.olsun(d.esya("gold_ingot") === 5, "Sandığa sağ tıklayınca " + d.esya("gold_ingot") + " altın geldi, 5 bekleniyordu. Yeni Koşul giriş mi, eskisine bağlı mı?"); });
dene("Başka bloğa tıklayınca gelmiyor", function (d) { d.is({ tur: "blok", x: 2, y: 63, z: 3, el: "sag" }); d.is({ tur: "blok", x: 0, y: 63, z: 3, el: "sag" }); d.is({ tur: "blok", x: 3, y: 63, z: 4, el: "sag" }); d.olsun(!d.esya("gold_ingot"), "Yere sağ tıklayınca da altın geldi. Olayın girişine x == 0 && z == 4 koşulunu koy."); });
dene("Sandık yine bir kez veriyor", function (d) { for (var i = 0; i < 3; i++) d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.olsun(d.esya("gold_ingot") === 5, "Üç tıklamada " + d.esya("gold_ingot") + " altın geldi, 5 bekleniyordu."); d.olsun(d.gordu("sandik bos"), "İkinci tıklamada Sandık boş. yazmadı."); });
dene("Sandığa tıkladın", function (d) { d.olsun(d.yapti(/^tikla:0,64,4$/), "Paneli kapat, Sandığa sağ tıkla düğmesine bas."); });
```

```yanlis
k.settings.block_interact = [{ tur: "event", siklik: 1, ad: "odul", ozel: "" }];
yap("tikla:0,64,4");
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 5, tur: "kosul", x: 90, y: 10, ikili: false, kosul: { kip: "ifade", bloklar: [], ifade: "x == 0 && z == 4" } });
g.ana = 5;
k.settings.block_interact = [{ tur: "event", siklik: 1, ad: "odul", ozel: "" }];
yap("tikla:0,64,4");
```

## Kapağı tut, biraz beklet
bravo: Pencere açılmadı, altın bir saniye sonra geldi. Aradaki ikinci basış da kandıramadı.
bolumler: events
ac: events/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2}], "kontrol": ["tikla:0,64,4:Sandığa sağ tıkla", "tikla:2,63,3:Yere sağ tıkla", "sohbet"], "defterGoster": true}

İki kusur kaldı. Sandığa basınca boş sandık penceresi de açılıyor, bir de ödül çok birden geliyor.

- **İptal** düğümü olayı iptal eder: Minecraft'ın kendi yapacağı iş, burada pencere, olmaz.
- **Zamanlayıcı** altındaki kolu verdiğin tik kadar bekletir. 20 tik bir saniyedir. Öbür dallar beklemez.

**İki tuzak:** İptal, Zamanlayıcı'nın altındaysa geç kalır; pencere çoktan açılmıştır. Durumu bekledikten sonra yazarsan o bir saniyede ikinci kez basan oyuncu ikinci ödülü alır. Önce işaretle, sonra beklet, sonra ver.

```kurulum
{"events": {"odul": {"ana": 5, "dugum": [{"no": 5, "tur": "kosul", "x": 170, "y": 10, "ikili": false, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "x == 0 && z == 4"}}, {"no": 1, "tur": "kosul", "x": 90, "y": 110, "ikili": true, "kosul": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "sandik", "kiyas": ">=", "deger": 1, "metin": "", "hedef": "subject"}]}}, {"no": 3, "tur": "komut", "x": 10, "y": 210, "komut": "tellraw @s {\"text\":\"Sandık boş.\"}"}, {"no": 4, "tur": "tetik", "x": 170, "y": 210, "tetik": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "sandik", "deger": "1", "hedef": "subject"}], "ozel": "", "iptal": false, "ikili": false}, {"no": 2, "tur": "komut", "x": 170, "y": 310, "komut": "give @s gold_ingot 5"}], "bag": [[5, 1], [1, 3], [1, 4], [4, 2]]}}, "settings": {"block_interact": [{"tur": "event", "siklik": 1, "ad": "odul", "ozel": ""}]}}
```

```gorev
Sandık penceresi hiç açılmasın. Altın, tıklamadan 20 tik sonra gelsin; durum ise hemen yazılsın.
```

```adimlar
1. Bir **İptal** ekle. En üstteki Koşul'un yuvarlağından ona bağla.
2. Durum yazan kutuyu seç, **U** ile altındaki bağı kaldır.
3. Bir **Zamanlayıcı** ekle: `20`. Durum kutusundan ona, ondan altın kutusuna bağla.
4. **Kapat**, sandığa art arda iki kez sağ tıkla.
```

```cozum
var g = k.events.odul;
g.dugum.push({ no: 6, tur: "zaman", x: 170, y: 310, tik: 20 }, { no: 7, tur: "iptal", x: 330, y: 110 });
g.dugum.forEach(function (x) { if (x.no === 2) x.y = 410; });
g.bag = [[5, 1], [5, 7], [1, 3], [1, 4], [4, 6], [6, 2]];
yap("tikla:0,64,4");
```

```ipucu
Altın iki yoldan geliyorsa eski bağ duruyordur. Durum kutusunu seç, **U**'ya bas, yalnız Zamanlayıcı'ya bağla.
```

```denetim
dene("Pencere açılmıyor", function (d) { var s = d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.olsun(!s.acildi, "Sandığın penceresi açıldı. İptal düğümü en üstteki Koşul'a bağlı olmalı, Zamanlayıcı'nın altına değil."); });
dene("Altın bir saniye sonra geliyor", function (d) { d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.bekle(10); d.olsun(!d.esya("gold_ingot"), "Yarım saniye sonra " + d.esya("gold_ingot") + " altın gelmişti bile. Altın kutusuna yalnız Zamanlayıcı'dan bağ gitsin."); d.bekle(15); d.olsun(d.esya("gold_ingot") === 5, "25 tik sonra " + d.esya("gold_ingot") + " altın var, 5 bekleniyordu. Zamanlayıcı 20 mi, altın kutusuna bağlı mı?"); });
dene("Beklerken basan ikinci kez almıyor", function (d) { for (var i = 0; i < 3; i++) { d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.bekle(3); } d.bekle(40); d.olsun(d.esya("gold_ingot") === 5, "Bir saniye içinde üç kez basınca " + d.esya("gold_ingot") + " altın geldi. Durumu Zamanlayıcı'dan önce yaz."); });
dene("Sandığa tıkladın", function (d) { d.olsun(d.yapti(/^tikla:0,64,4$/), "Paneli kapat, Sandığa sağ tıkla düğmesine bas."); });
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 6, tur: "zaman", x: 170, y: 210, tik: 20 }, { no: 7, tur: "iptal", x: 330, y: 110 });
g.bag = [[5, 1], [5, 7], [1, 3], [1, 6], [6, 4], [4, 2]];
yap("tikla:0,64,4");
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 6, tur: "zaman", x: 170, y: 310, tik: 20 }, { no: 7, tur: "iptal", x: 330, y: 410 });
g.bag = [[5, 1], [1, 3], [1, 4], [4, 6], [6, 2], [6, 7]];
yap("tikla:0,64,4");
```

## Hesabı scripte bırak
bravo: Akış düğümlerde, hesap scriptte. İkisi de iyi olduğu işi yapıyor.
bolumler: events, scripts
ac: events/odul
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2}], "kontrol": ["tikla:0,64,4:Sandığa sağ tıkla", "tikla:2,63,3:Yere sağ tıkla", "sohbet"], "defterGoster": true}

Ödül her seferinde 5 olmasın, 3 ile 8 arasında rastgele olsun. Olay düzenleyicisinde hesap, değişken ya da tekrar düğümü **yoktur**; onlar **Fonksiyonlar** bölümünde.

Olayın içinden kod çağırmanın yolu **Tetikleyici** düğümüne **Script** bloğu koymaktır. Script aynı oyuncuyu özne olarak görür.

`odul_ver` scripti hazır. **Scriptler** bölümünde aç, oku.

```kurulum
{"events": {"odul": {"ana": 5, "dugum": [{"no": 5, "tur": "kosul", "x": 170, "y": 10, "ikili": false, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "x == 0 && z == 4"}}, {"no": 1, "tur": "kosul", "x": 90, "y": 110, "ikili": true, "kosul": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "sandik", "kiyas": ">=", "deger": 1, "metin": "", "hedef": "subject"}]}}, {"no": 3, "tur": "komut", "x": 10, "y": 210, "komut": "tellraw @s {\"text\":\"Sandık boş.\"}"}, {"no": 4, "tur": "tetik", "x": 170, "y": 210, "tetik": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "sandik", "deger": "1", "hedef": "subject"}], "ozel": "", "iptal": false, "ikili": false}, {"no": 6, "tur": "zaman", "x": 170, "y": 310, "tik": 20}, {"no": 7, "tur": "iptal", "x": 330, "y": 110}, {"no": 2, "tur": "komut", "x": 170, "y": 410, "komut": "give @s gold_ingot 5"}], "bag": [[5, 1], [5, 7], [1, 3], [1, 4], [4, 6], [6, 2]]}}, "settings": {"block_interact": [{"tur": "event", "siklik": 1, "ad": "odul", "ozel": ""}]}, "scripts": {"odul_ver": "function main(c)\n{\n    var p = c.getSubject(),\n        n = 3 + Math.floor(Math.random() * 6);\n\n    p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", n));\n    p.send(\"§6\" + n + \" altın buldun!\");\n}\n"}}
```

```gorev
5 altın veren **Komut** düğümünün yerine `odul_ver` scriptini çalıştıran bir **Tetikleyici** koy.
```

```adimlar
1. Altın veren **Komut** kutusunu seç, **Kaldır**.
2. Bir **Tetikleyici** ekle, içine **Script** bloğu: listeden **odul_ver**.
3. **Zamanlayıcı**'nın yuvarlağından ona bağla.
4. **Kapat**, sandığa sağ tıkla.
```

```cozum
var g = k.events.odul;
g.dugum = g.dugum.filter(function (x) { return x.no !== 2; });
g.dugum.push({ no: 8, tur: "tetik", x: 170, y: 410, tetik: [{ tur: "script", siklik: 1, ad: "odul_ver", fonksiyon: "", satirici: false, kod: "" }] });
g.bag = g.bag.filter(function (b) { return b[1] !== 2; }).concat([[6, 8]]);
yap("tikla:0,64,4");
```

```ipucu
Kutuyu kaldırınca ona giden bağ da silinir. Yenisini Zamanlayıcı'ya bağlamayı unutma.
```

```denetim
dene("Şans en düşükken 3 altın", function (d) { d.sans(0); d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.bekle(25); d.olsun(d.esya("gold_ingot") === 3, "En kötü şansla " + d.esya("gold_ingot") + " altın geldi, 3 bekleniyordu. " + (d.esya("gold_ingot") > 5 ? "Eski Komut düğümü hâlâ bağlı." : d.esya("gold_ingot") === 5 ? "Altını hâlâ Komut düğümü veriyor." : "Script kutusu Zamanlayıcı'ya bağlı mı?")); });
dene("Şans en yüksekken 8 altın", function (d) { d.sans(0.999); d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.bekle(25); d.olsun(d.esya("gold_ingot") === 8, "En iyi şansla " + d.esya("gold_ingot") + " altın geldi, 8 bekleniyordu."); });
dene("İkinci tıklama yine boş", function (d) { d.sans(0); d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.bekle(25); d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.bekle(25); d.olsun(d.esya("gold_ingot") === 3 && d.gordu("sandik bos"), "İkinci tıklamada ödül yeniden geldi ya da Sandık boş. yazmadı."); });
dene("Sandığa tıkladın", function (d) { d.olsun(d.yapti(/^tikla:0,64,4$/), "Paneli kapat, Sandığa sağ tıkla düğmesine bas."); });
```

```yanlis
var g = k.events.odul;
g.dugum.push({ no: 8, tur: "tetik", x: 170, y: 510, tetik: [{ tur: "script", siklik: 1, ad: "odul_ver", fonksiyon: "", satirici: false, kod: "" }] });
g.bag.push([2, 8]);
yap("tikla:0,64,4");
```

```yanlis
var g = k.events.odul;
g.dugum = g.dugum.filter(function (x) { return x.no !== 2; });
g.dugum.push({ no: 8, tur: "tetik", x: 170, y: 410, tetik: [{ tur: "script", siklik: 1, ad: "odul_ver", fonksiyon: "", satirici: false, kod: "" }] });
g.bag = g.bag.filter(function (b) { return b[1] !== 2; });
yap("tikla:0,64,4");
```

## Düğüm mü, script mi?
Yeni bir iş geldi: on iki çeşit eşyanın bulunma şansını oyuncunun seviyesine göre hesaplayıp sandığı doldurmak. Hangisiyle yaparsın?

```secenek
- [ ] Düğümle, çünkü kod yazmaktan kolaydır. :: Üç dört kutuda kolaydır. On iki eşya ve bir hesap otuz kutu eder; bir sayıyı değiştirmek için hepsini tek tek açarsın.
- [x] Scriptle. Uzun ve hesaplı iş kodda kısa kalır. :: Doğru. Düğüm, bir bakışta okunan kısa akışlar içindir: "şu olduysa bunu yap, olmadıysa şunu". Döngü ve hesap başlayınca script daha kısadır.
- [ ] Fark etmez, ikisi de aynı şeyi yapar. :: Sonuç aynı olabilir ama bakımı değil. Bir ay sonra açtığında otuz kutuyu mu okumak istersin, yirmi satırı mı?
```

## Zor hali: aynı sandık, bu kez script
bravo: Yedi kutunun yaptığını bir ekran kod yaptı. İkisini yan yana koyup seçebilirsin.
bolumler: scripts, settings, events
ac: scripts/sandik
ortam: {"kip": 0, "konum": [0.5, 1.5], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2}], "kontrol": ["tikla:0,64,4:Sandığa sağ tıkla", "tikla:2,63,3:Yere sağ tıkla", "sohbet"], "defterGoster": true}

Az önce kurduğun olayın tamamını `sandik` adlı scripte yaz. **Olaylar** bölümünde düğümlü hali duruyor; bakarak çevir. Her kutunun kodda bir karşılığı var:

| Kutu | Kod |
| --- | --- |
| Koşul (yer) | `if (...) return;` |
| İptal | `c.cancel();` |
| Koşul (İkili) | `if` ve `return` |
| Durum | `getStates().setNumber(...)` |
| Zamanlayıcı | `c.scheduleScript(20, function (c) { ... });` |

```kurulum
{"events": {"odul": {"ana": 5, "dugum": [{"no": 5, "tur": "kosul", "x": 170, "y": 10, "ikili": false, "kosul": {"kip": "ifade", "bloklar": [], "ifade": "x == 0 && z == 4"}}, {"no": 1, "tur": "kosul", "x": 90, "y": 110, "ikili": true, "kosul": {"kip": "kosul", "ifade": "", "bloklar": [{"tur": "state", "degil": false, "veya": false, "id": "sandik", "kiyas": ">=", "deger": 1, "metin": "", "hedef": "subject"}]}}, {"no": 3, "tur": "komut", "x": 10, "y": 210, "komut": "tellraw @s {\"text\":\"Sandık boş.\"}"}, {"no": 4, "tur": "tetik", "x": 170, "y": 210, "tetik": [{"tur": "state", "siklik": 1, "mod": "ayarla", "anahtar": "sandik", "deger": "1", "hedef": "subject"}], "ozel": "", "iptal": false, "ikili": false}, {"no": 6, "tur": "zaman", "x": 170, "y": 310, "tik": 20}, {"no": 7, "tur": "iptal", "x": 330, "y": 110}, {"no": 2, "tur": "tetik", "x": 170, "y": 410, "tetik": [{"tur": "script", "siklik": 1, "ad": "odul_ver", "fonksiyon": "", "satirici": false, "kod": ""}], "ozel": "", "iptal": false, "ikili": false}], "bag": [[5, 1], [5, 7], [1, 3], [1, 4], [4, 6], [6, 2]]}}, "settings": {"block_interact": [{"tur": "event", "siklik": 1, "ad": "odul", "ozel": ""}]}, "scripts": {"odul_ver": "function main(c)\n{\n    var p = c.getSubject(),\n        n = 3 + Math.floor(Math.random() * 6);\n\n    p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", n));\n    p.send(\"§6\" + n + \" altın buldun!\");\n}\n", "sandik": "function main(c)\n{\n    if (c.getValue(\"x\") !== 0 || c.getValue(\"z\") !== 4) return;\n\n    // Buradan sonrası senin\n}\n"}}
```

```gorev
`sandik` scripti düğümlü sandığın aynısını yapsın: pencere açılmasın (`c.cancel()`), ilk basana 20 tik sonra (`c.scheduleScript(20, ...)`) 3 ile 8 arası altın gelsin (`3 + Math.floor(Math.random() * 6)`), sonraki basışlarda `Sandık boş.` yazsın. **Blok: oyuncu etkileşime girdi** artık Olay'ı değil bu scripti çalıştırsın. Sonra sandığa sağ tıkla.
```

```adimlar
1. `// Buradan sonrası senin` satırının yerine sırayla: iptal, durum sorusu, durumu yaz, zamanla.
2. **Sunucu ayarları**, **Blok: oyuncu etkileşime girdi**. **Olay** bloğunu kaldır, **Script** bloğu ekle, **sandik**'ı seç.
3. **Kapat**, sandığa iki kez sağ tıkla.
```

```cozum
k.scripts.sandik = "function main(c)\n{\n    if (c.getValue(\"x\") !== 0 || c.getValue(\"z\") !== 4) return;\n\n    c.cancel();\n\n    var p = c.getSubject(),\n        s = p.getStates();\n\n    if (s.has(\"sandik\"))\n    {\n        p.send(\"Sandık boş.\");\n        return;\n    }\n\n    s.setNumber(\"sandik\", 1);\n\n    c.scheduleScript(20, function (c)\n    {\n        var n = 3 + Math.floor(Math.random() * 6);\n\n        p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", n));\n        p.send(\"§6\" + n + \" altın buldun!\");\n    });\n}\n";
k.settings.block_interact = [{ tur: "script", siklik: 1, ad: "sandik", fonksiyon: "", satirici: false, kod: "" }];
yap("tikla:0,64,4");
```

```ipucu
İki sandık birden çalışıyorsa Olay bloğu hâlâ listededir. Onu seç, **Kaldır**.
```

```ipucu
Rastgele sayı: `3 + Math.floor(Math.random() * 6)` 3, 4, 5, 6, 7 ya da 8 verir.
```

```denetim
dene("Listede yalnız script var", function (d) { var l = (d.k.settings || {}).block_interact || []; d.olsun(l.some(function (t) { return t.tur === "script" && t.ad === "sandik"; }), "Blok: oyuncu etkileşime girdi listesinde sandik scripti yok."); d.olsun(!l.some(function (t) { return t.tur === "event"; }), "Olay bloğu hâlâ listede, ikisi birden çalışır. Olay'ı kaldır."); });
dene("Pencere kapalı, altın 20 tik sonra", function (d) { d.sans(0); var s = d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.olsun(!s.acildi, "Sandığın penceresi açıldı. c.cancel(); eksik."); d.bekle(10); d.olsun(!d.esya("gold_ingot"), "Altın beklemeden geldi. scheduleScript(20, ...) içinde ver."); d.bekle(16); d.olsun(d.esya("gold_ingot") === 3, "En kötü şansla " + d.esya("gold_ingot") + " altın geldi, 3 bekleniyordu."); });
dene("Hızlı basan bir kez alıyor", function (d) { d.sans(0.999); for (var i = 0; i < 3; i++) { d.is({ tur: "blok", x: 0, y: 64, z: 4, el: "sag" }); d.bekle(3); } d.bekle(40); d.olsun(d.esya("gold_ingot") === 8, "Üç hızlı basışta " + d.esya("gold_ingot") + " altın geldi, en iyi şansla 8 bekleniyordu. Durumu zamanlamadan önce yaz."); d.olsun(d.gordu("sandik bos"), "Sonraki basışlarda Sandık boş. yazmadı."); });
dene("Yere basınca hiçbir şey olmuyor", function (d) { d.is({ tur: "blok", x: 2, y: 63, z: 3, el: "sag" }); d.bekle(25); d.olsun(!d.esya("gold_ingot") && !d.sohbet().length, "Sandık olmayan bloğa basınca da script çalıştı. İlk satırdaki if kalsın."); });
dene("Sandığa tıkladın", function (d) { d.olsun(d.yapti(/^tikla:0,64,4/), "Paneli kapat ve sandığa sağ tıkla: scripti bir de kendin gör."); });
```

```yanlis
k.scripts.sandik = "function main(c)\n{\n    if (c.getValue(\"x\") !== 0 || c.getValue(\"z\") !== 4) return;\n\n    c.cancel();\n\n    var p = c.getSubject(),\n        s = p.getStates();\n\n    if (s.has(\"sandik\"))\n    {\n        p.send(\"Sandık boş.\");\n        return;\n    }\n\n    c.scheduleScript(20, function (c)\n    {\n        s.setNumber(\"sandik\", 1);\n        p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", 3 + Math.floor(Math.random() * 6)));\n    });\n}\n";
k.settings.block_interact = [{ tur: "script", siklik: 1, ad: "sandik", fonksiyon: "", satirici: false, kod: "" }];
yap("tikla:0,64,4");
```

```yanlis
k.scripts.sandik = "function main(c)\n{\n    if (c.getValue(\"x\") !== 0 || c.getValue(\"z\") !== 4) return;\n\n    var p = c.getSubject();\n\n    if (p.getStates().has(\"sandik\")) { p.send(\"Sandık boş.\"); return; }\n\n    p.getStates().setNumber(\"sandik\", 1);\n    c.scheduleScript(20, function (c) { p.giveItem(mappet.createItem(\"minecraft:gold_ingot\", 3 + Math.floor(Math.random() * 6))); });\n}\n";
k.settings.block_interact.push({ tur: "script", siklik: 1, ad: "sandik", fonksiyon: "", satirici: false, kod: "" });
yap("tikla:0,64,4");
```

## Kendi oyununda yap

```liste
- Bir sandık koy, **F3** ile hedeflediğin bloğun koordinatını oku, olayı o noktaya kur :: Ekranın solundaki "Looking at" satırıdır.
- Grafiği seçili düğümle **F**, **U**, **M**, **C** tuşlarıyla düzenle :: Gerçek düzenleyicide düğüm eklemek için boş yere sağ tıklanır, menüde **Düğüm ekle...** çıkar.
- Sandık yerine sıradan bir taşa bağlayacaksan ifadeye `&& hand == "main"` ekle :: Taş gibi bir şey açmayan blokta Minecraft tıklamayı iki el için ayrı ayrı yollar; olay iki kez çalışır.
- Bekleyen bir olayı durdur: `/mp event stop odul` :: Zamanlayıcı'da bekleyen kollar silinir, sohbette kaç tane olduğu yazar.
- Bir düğümü kendine geri bağla ve ne olduğuna bak :: Sonsuza gitmez. Mappet düğüm sayısını ve iç içe derinliği sınırlar, sınıra varınca olayı keser.
```

## Son

Olay, scriptin rakibi değil, elektrik panosudur: neyin neyi çalıştırdığı tek bakışta görünür. Kutular çoğalınca ya da hesap başlayınca işi scripte ver, düğümde yalnız akış kalsın.

Aynı düzenleyicinin hesap yapabilen bir kardeşi var: girdisi ve dönüş değeri olan **Fonksiyonlar**. Sıradaki derste üç yerde tekrarlanan bir hesabı tek yere toplayacaksın.
