# İlk projen: şans kutusu
slug: sans-kutusu
seviye: kolay
bolum: Kendi sistemin
sure: 4
simge: ender_chest
ozet: Rastgele ödül, sayaç, bekleme süresi, gecikmeli açılış. Öğrendiğin her şey tek scriptte.
hedef: Sunucuna gerçekten koyabileceğin bir şans kutusu yazacaksın, hem de parça parça.

Büyük scriptler bir oturuşta yazılmaz. Önce en küçük çalışan parça yazılır, denenir, sonra üstüne eklenir. Bu derste beş adımda böyle bir sistem kuracaksın:

1. Rastgele bir ödül ver.
2. İşi bir fonksiyona al, başlık ve sayaç ekle.
3. Bekleme süresi koy.
4. Kutuyu yavaş aç.
5. Her onuncu kutuda elmas garantisi ver.

Her adım bir öncekinin bitmiş haliyle başlar.

## Ödül tablosu
bravo: Tablo hazır. Yeni ödül eklemek artık bir satır.
ortam: {"tetik": "sagtik", "elde": "ender_chest"}

Bir ödülün üç bilgisi var: kimliği, adedi, ekranda görünecek adı. Birbirine ait bilgiler süslü parantezle tek pakette toplanır; buna **nesne** denir. İçindeki bilgi noktayla okunur:

```javascript
var odul = { id: "minecraft:bread", adet: 5, ad: "Ekmek" };

odul.id      // "minecraft:bread"
odul.adet    // 5
```

Yandaki `ODULLER` dizisinin her elemanı böyle bir pakettir.

```gorev
`ODULLER` tablosundan rastgele bir ödül seç, **doğru adediyle** ver ve sohbete ödülün adını yaz.
```

```baslangic
var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var odul = ODULLER[0];

    p.giveItem(mappet.createItem(odul.id, 1));
    p.send("§7Kutudan çıkan: §f?");
}
```

```cozum
var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.send("§7Kutudan çıkan: §f" + odul.ad);
}
```

```ipucu
Rastgele sıra kalıbı 9. dersten: `Math.floor(Math.random() * ODULLER.length)`. Bunu `ODULLER[...]` köşeli parantezinin içine yaz.
```

```ipucu
Adet için `1` yerine `odul.adet`, mesajdaki `?` yerine de `odul.ad` gelecek.
```

```denetim
dene("Dört ödül de çıkabiliyor, adetleri doğru", function (d) {
  [[0.1, "bread", 5, "Ekmek"], [0.3, "iron_ingot", 3, "Demir külçe"], [0.6, "gold_ingot", 2, "Altın külçe"], [0.99, "diamond", 1, "Elmas"]].forEach(function (s) {
    var once = d.esya(s[1]);
    d.sans(s[0]); d.calistir();
    var geldi = d.esya(s[1]) - once;
    d.olsun(geldi > 0, "Şans sayısı " + s[0] + " gelince " + s[3] + " çıkmalıydı ama çıkmadı.");
    d.olsun(geldi === s[2], s[3] + " " + geldi + " adet verildi, tabloda " + s[2] + " yazıyor. odul.adet kullan.");
  });
}, { elde: "ender_chest" });
dene("Sohbette çıkan ödülün adı yazıyor", function (d) {
  d.sans(0.3); d.calistir();
  d.olsun(d.gordu("demir kulce"), "Demir külçe çıktı, sohbette \"" + d.sonMesaj() + "\" yazdı.");
}, { elde: "ender_chest" });
```

## Kutuyu açan fonksiyon
bravo: main kısa kaldı, iş ac fonksiyonunda. Dördüncü adımda bunun ekmeğini yiyeceğiz.
ortam: {"tetik": "sagtik", "elde": "ender_chest", "defterGoster": true}

Kutuyu açma işini `ac(c, ad)` adında bir fonksiyona taşıdık. Oyuncuyu değil **adını** veriyoruz, çünkü birazdan kutu gecikmeli açılacak ve oyuncuyu yeniden bulmamız gerekecek.

Eksik olan iki şey var: gösteriş ve hafıza.

```gorev
`ac` fonksiyonuna ekle:

1. Ödülün adı ekranın ortasında **başlık** olarak çıksın.
2. Defterdeki `kutu_sayi` her kutuda 1 artsın ve sohbete `Bu 1. kutun.`, `Bu 2. kutun.` diye yazsın.
```

```baslangic
var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];

    p.giveItem(mappet.createItem(odul.id, odul.adet));
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    ac(c, String(p.getName()));
}
```

```cozum
var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    ac(c, String(p.getName()));
}
```

```ipucu
Sayaç için 13. dersteki tek satırlık yol: `var kacinci = p.getStates().add("kutu_sayi", 1);`
```

```ipucu
`p.sendTitle("§6" + odul.ad);` ve `p.send("§7Bu " + kacinci + ". kutun.");`
```

```denetim
dene("Ödülün adı başlıkta çıkıyor", function (d) {
  d.sans(0.6); d.calistir();
  d.olsun(d.baslik().length > 0, "Ekranın ortasında başlık çıkmadı.");
  d.olsun(sade(d.baslik()[0]).indexOf("altin kulce") >= 0, "Altın külçe çıktı, başlıkta \"" + duz(d.baslik()[0]) + "\" yazdı.");
});
dene("Kaçıncı kutu olduğunu yazıyor", function (d) {
  d.calistir(); d.olsun(d.gordu(/bu 1\. kutun/), "İlk kutuda \"" + (d.sonMesaj() || "hiçbir şey") + "\" yazdı.");
  d.calistir(); d.olsun(d.gordu(/bu 2\. kutun/), "İkinci kutuda \"" + d.sonMesaj() + "\" yazdı.");
});
dene("Sayaç defterde kutu_sayi adıyla duruyor", function (d) {
  d.calistir();
  d.olsun(d.gordu(/bu 8\. kutun/), "Defterinde 7 yazan oyuncu \"" + d.sonMesaj() + "\" gördü.");
}, { defter: { kutu_sayi: 7 } });
```

## Bekleme süresi
bravo: Oyunlardaki her "yeniden kullanmak için 42 saniye" yazısının altında bu dört satır var.
ortam: {"tetik": "sagtik", "elde": "ender_chest", "defterGoster": true, "kontrol": ["ilerlet"]}

Şu anda oyuncu tıkladıkça ödül alıyor. Son açılış zamanını deftere yazıp aradan geçen süreye bakacağız.

`Date.now()` şu anki zamanı milisaniye olarak verir; 1000 milisaniye bir saniyedir:

```javascript
var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;   // saniye
```

Hiç açmamış oyuncuda `kutu_son` 0'dır, geçen süre devasa çıkar ve ilk kutu hemen açılır.

Oyunun altındaki **Zamanı ilerlet** düğmesiyle beklemeden deneyebilirsin.

```gorev
İki kutu arasında `BEKLEME` (60) saniye geçsin. Süre dolmadıysa aksiyon çubuğuna kalan saniyeyi yaz ve bitir.
```

```baslangic
var BEKLEME = 60;

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    // 1. gecen, BEKLEME'den küçükse kalan süreyi yaz ve bitir

    // 2. şimdiki zamanı kutu_son sayfasına yaz

    ac(c, String(p.getName()));
}
```

```cozum
var BEKLEME = 60;

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    defter.setNumber("kutu_son", Date.now());

    ac(c, String(p.getName()));
}
```

```ipucu
Birinci iş bir `if (gecen < BEKLEME)` bloğu. İçinde aksiyon çubuğu mesajı ve `return`.
```

```ipucu
Kalan süre `BEKLEME - gecen`. Küsurat çıkmasın diye `Math.ceil(...)` içine al.
```

```ipucu
İkinci iş: `defter.setNumber("kutu_son", Date.now());`
```

```denetim
dene("İlk kutu hemen açılıyor", function (d) { var n = d.esya(); d.calistir(); d.olsun(d.esya() > n, "İlk denemede ödül çıkmadı."); });
dene("Hemen ikinci kez tıklayınca ödül yok", function (d) {
  d.calistir(); var n = d.esya(); d.calistir();
  d.olsun(d.esya() === n, "Peş peşe iki tıklamada iki ödül çıktı.");
  d.olsun(d.aksiyon().length > 0, "Süre dolmadığında aksiyon çubuğuna bir şey yazmadı.");
});
dene("10 saniye sonra 50 saniye kaldığını söylüyor", function (d) {
  d.calistir(); d.bekle(200); d.temizle(); d.calistir();
  d.olsun(d.aksiyon().length > 0, "Aksiyon çubuğuna bir şey yazmadı.");
  d.olsun(/(^|[^\d-])50(\D|$)/.test(duz(d.aksiyon()[0])), "Aksiyon çubuğunda \"" + duz(d.aksiyon()[0]) + "\" yazdı, içinde 50 olmalıydı.");
});
dene("Bir dakika sonra yeniden açılıyor", function (d) {
  d.calistir(); var n = d.esya(); d.bekle(1201); d.calistir();
  d.olsun(d.esya() > n, "60 saniye geçti ama kutu açılmadı.");
});
dene("Erken tıklamak süreyi baştan başlatmıyor", function (d) {
  d.calistir(); d.bekle(800); d.calistir(); var n = d.esya(); d.bekle(420); d.calistir();
  d.olsun(d.esya() > n, "Oyuncu süre dolmadan tıkladı diye bekleme baştan başladı. kutu_son yazan satır if bloğundan sonra olmalı.");
});
```

```yanlis
var BEKLEME = 60;
var ODULLER = [{ id: "minecraft:bread", adet: 5, ad: "Ekmek" }];

function main(c)
{
    var p = c.getSubject();
    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    defter.setNumber("kutu_son", Date.now());

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§c" + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    p.giveItem(mappet.createItem("minecraft:bread", 5));
}
```

## Heyecanı uzat
bravo: Script hazır. Bu haliyle sunucuna koyabilirsin.
ortam: {"tetik": "sagtik", "elde": "ender_chest", "defterGoster": true, "kontrol": ["ilerlet"]}

Ödül anında çıkınca heyecan kalmıyor. Kutu bir buçuk saniyede açılsın.

`ac` fonksiyonu oyuncuyu adıyla bulduğu ve yoksa bittiği için geç çağırmaya hazır. Bütün iş `main`'in son satırında.

```gorev
Tıklayınca aksiyon çubuğunda `Kutu açılıyor...` yazsın, ödül **1,5 saniye sonra** çıksın.
```

```baslangic
var BEKLEME = 60;

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    defter.setNumber("kutu_son", Date.now());

    ac(c, String(p.getName()));
}
```

```cozum
var BEKLEME = 60;

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    defter.setNumber("kutu_son", Date.now());

    var ad = String(p.getName());

    p.sendActionBar("§7Kutu açılıyor...");
    c.scheduleScript(30, function (c2) { ac(c2, ad); });
}
```

```ipucu
1,5 saniye 30 tick eder.
```

```ipucu
Önce adı sakla: `var ad = String(p.getName());` Sonra `c.scheduleScript(30, function (c2) { ac(c2, ad); });`
```

```denetim
dene("Tıklayınca \"Kutu açılıyor...\" yazıyor", function (d) {
  var n = d.esya();
  d.calistir();
  d.olsun(d.aksiyon().some(function (m) { return sade(m).indexOf("aciliyor") >= 0; }), "Aksiyon çubuğunda \"Kutu açılıyor...\" yok.");
  d.olsun(d.esya() === n, "Ödül beklemeden çıktı.");
});
dene("Ödül 1,5 saniye sonra çıkıyor", function (d) {
  var n = d.esya();
  d.calistir(); d.bekle(25);
  d.olsun(d.esya() === n, "Ödül erken çıktı: 1,5 saniye 30 tick eder.");
  d.bekle(10);
  d.olsun(d.esya() > n, "35 tick geçti, ödül çıkmadı.");
});
dene("Kutu açılırken oyuncu çıkarsa hata yok", function (d) { d.calistir(); d.bekle(10); d.cik(); d.bekle(30); });
```

## Onuncu kutu garantisi
bravo: Kendi oyun kuralını koydun. Bu adımı kimse sana satır satır göstermedi.
ortam: {"tetik": "sagtik", "elde": "ender_chest", "defterGoster": true, "kontrol": ["ilerlet"], "defter": {"kutu_sayi": 8}}

Son adım tamamen senin. Şansı kötü giden oyuncuyu üzmemek için her **onuncu** kutudan mutlaka elmas çıksın.

Yeni bir işaret gerekiyor: `%` bölümden **kalanı** verir.

```javascript
17 % 10    // 7
20 % 10    // 0: tam bölünüyor
```

Bir sayı 10'un katıysa `sayi % 10 === 0` doğrudur. Denemen kolay olsun diye oyuncu 8 kutu açmış durumda başlıyor.

```gorev
10., 20., 30. ... kutudan her zaman **Elmas** çıksın. Diğer kutular yine rastgele olsun.
```

```baslangic
var BEKLEME = 60;

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    defter.setNumber("kutu_son", Date.now());

    var ad = String(p.getName());

    p.sendActionBar("§7Kutu açılıyor...");
    c.scheduleScript(30, function (c2) { ac(c2, ad); });
}
```

```cozum
var BEKLEME = 60;

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    if (kacinci % 10 === 0)
    {
        odul = ODULLER[3];
    }

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.send("§7Bu " + kacinci + ". kutun.");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    defter.setNumber("kutu_son", Date.now());

    var ad = String(p.getName());

    p.sendActionBar("§7Kutu açılıyor...");
    c.scheduleScript(30, function (c2) { ac(c2, ad); });
}
```

```ipucu
`kacinci` kutusu zaten var. Ödül verilmeden **önce** bir `if` ile bak.
```

```ipucu
Koşul doğruysa `odul` kutusunun içini değiştir: elmas listenin son elemanı, sırası 3.
```

```denetim
dene("10. kutudan elmas çıkıyor", function (d) {
  d.sans(0.1); d.calistir(); d.bekle(35);
  d.olsun(d.esya("diamond") === 1, "Defterinde 9 yazan oyuncunun 10. kutusundan \"" + duz(d.baslik()[0] || "hiçbir şey") + "\" çıktı.");
  d.olsun(d.esya("bread") === 0, "Elmasın yanında ekmek de verildi. İkinci bir giveItem yerine odul kutusunu değiştir.");
}, { defter: { kutu_sayi: 9 } });
dene("30. kutudan da elmas çıkıyor", function (d) {
  d.sans(0.1); d.calistir(); d.bekle(35);
  d.olsun(d.esya("diamond") === 1, "30. kutudan elmas çıkmadı. kacinci === 10 yerine kacinci % 10 === 0 kullan.");
}, { defter: { kutu_sayi: 29 } });
dene("Başlıkta da Elmas yazıyor", function (d) {
  d.sans(0.1); d.calistir(); d.bekle(35);
  d.olsun(d.baslik().length > 0 && sade(d.baslik()[0]).indexOf("elmas") >= 0, "Elmas verildi ama başlıkta \"" + duz(d.baslik()[0] || "") + "\" yazıyor.");
}, { defter: { kutu_sayi: 9 } });
dene("Diğer kutular rastgele kalıyor", function (d) {
  d.sans(0.1); d.calistir(); d.bekle(35);
  d.olsun(d.esya("bread") === 5, "11. kutudan ekmek çıkmalıydı.");
}, { defter: { kutu_sayi: 10 } });
```

```yanlis
var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];

function main(c)
{
    var p = c.getSubject();
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));
    var odul = kacinci === 10 ? ODULLER[1] : ODULLER[0];

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
}
```

## Son

Hiç kod bilmeden başladın; şimdi ödül tablosu, bekleme süresi, kalıcı sayaç ve gecikmeli açılışı olan bir sistemin var. Hepsini kendin yazdın.

Oyunda denemek için kodu kopyala, panelde `sans_kutusu` adıyla yeni bir script aç, yapıştır ve bir eşyanın sağ tıkına bağla.

Buradan sonrası:

- [Alıştırmalar](calismalar/index.md): seviye seviye görevler ve büyük projeler.
- [Hazır örnekler](ornekler/index.md): güç, NPC, arayüz ve sunucu scriptleri. Birini al, değiştir.
- [Rehberler](rehberler/index.md): "şunu nasıl yaparım" diye baktığın yer.
- [Serbest çalışma alanı](bootcamp/serbest.html): görev yok, istediğini yaz.
