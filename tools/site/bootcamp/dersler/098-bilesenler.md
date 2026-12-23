# Bütün bileşenler
slug: bilesenler
seviye: zor
bolum: Arayüz
sure: 15
simge: writable_book
ozet: Yazı kutusu, sayı alanı, liste, dönen morph, çubuk ve anahtarla bir karakter kartı kur.
hedef: Solda dönen bir kahraman, sağda ad, güç, sınıf ve deneyim çubuğu olan bir karakter kartı kuracaksın.

Bir formu düşün. Adını boş çizgiye yazarsın, cinsini kutucuklardan işaretlersin, yaşını sayıyla girersin. Her soru için doğru bir kutu vardır.

Mappet'te de öyle. Bugüne kadar üç parça kullandın: `label`, `button`, `item`. Geri kalanlar şunlar:

| Parça | İşi |
| --- | --- |
| `textbox`, `textarea` | Oyuncu tek satır ya da çok satır yazı yazar |
| `trackpad` | Sayı girer: ortasından sürükler ya da üstüne tıklayıp yazar |
| `stringList` | Hazır seçeneklerden birini seçer |
| `toggle` | Açar ya da kapatır |
| `text` | Uzun yazıyı satırlara bölerek gösterir |
| `icon` | Küçük simgeli düğme |
| `progress` | Dolan çubuk |
| `morph` | Dönen bir görünüş |
| `sound` | Pencereye özel ses |
| `click` | Görünmez tıklama alanı; kendi çizdiğini tıklanır yapar |

## Hangi iş, hangi parça
bravo: Kural kısa: seçenek belliyse yazdırma, seçtir. Oyuncu ne kadar az yazarsa o kadar az hata yapar.

```gorev
Her işi ona en uygun parçaya bağla.
```

```tasi
- Klanına ad versin => textbox :: Ad önceden bilinmez, oyuncu yazmak zorunda.
- 1 ile 10 arası güç seçsin => trackpad :: Sayıya sınır koyarsın; harf yazamaz, 11 giremez.
- Üç sınıftan birini seçsin => stringList :: Seçenek belli. Yazdırsan "savasci", "Savaşçı", "svşçı" gelir.
- Müziği kapatsın => toggle :: Yalnız iki hali olan her şey anahtardır.
- Deneyiminin yüzde kaçında olduğunu görsün => progress :: Çubuk oyuncudan bilgi almaz, yalnız gösterir.
- Kuracağı kahramanı önceden görsün => morph :: Görünüşü çizer; oyuncu sürükleyip çevirebilir.
```

## Ad ve güç
bravo: Biri yazı, biri sayı. İkisinin de sınırını Mappet tutuyor.

```javascript
sag.textbox("Gezgin", 16).id("ad").h(18);
sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
```

- `textbox("Gezgin", 16)`: ilk yazı ve en çok kaç harf. İkinciyi yazmazsan sınır 32 olur.
- `trackpad(1)`: ilk değer. `integer()` virgülü yasaklar, `limit(1, 10)` en azı ve en çoğu koyar. Sınır koymazsan oyuncu eksi bin de yazabilir.

Oyuncunun girdikleri `ctx.getData()` içinde gelir, her biri kendi id'siyle. Orada ne olup bittiğini sıradaki derste ayrıntılı göreceğiz.

```gorev
Sağ sütuna, Kaydet düğmesinin üstüne iki parça ekle:

1. id'si `ad` olan, en çok 16 harf alan bir yazı kutusu. Yüksekliği `h(18)`.
2. id'si `guc` olan, 1 ile 10 arasında tam sayı alan bir sayı alanı. Yüksekliği `h(18)`.

Çalıştırınca adını yaz, sayıyı ortasından sürükle, **Kaydet**'e bas.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);

    sag.button("Kaydet").id("kaydet").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kaydet")
    {
        p.send("§a" + veri.getString("ad") + ", güç " + veri.getInt("guc"));
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.button("Kaydet").id("kaydet").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kaydet")
    {
        p.send("§a" + veri.getString("ad") + ", güç " + veri.getInt("guc"));
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("").id("ad").maxLength(16).h(18);
    sag.trackpad(1).id("guc").limit(1, 10, true).h(18);
    sag.button("Kaydet").id("kaydet").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kaydet")
    {
        p.send("§a" + veri.getString("ad") + ", güç " + veri.getInt("guc"));
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").h(18);
    sag.button("Kaydet").id("kaydet").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kaydet")
    {
        p.send("§a" + veri.getString("ad") + ", güç " + veri.getInt("guc"));
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin").id("ad").h(18);
    sag.trackpad(1).id("guc").limit(1, 10).h(18);
    sag.button("Kaydet").id("kaydet").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kaydet")
    {
        p.send("§a" + veri.getString("ad") + ", güç " + veri.getInt("guc"));
    }
}
```

```ipucu
Yöntemler zincir gibi art arda yazılır: önce parça, sonra `.id(...)`, sonra ayarları, en sonda `.h(18)`.
```

```denetim
dene("Ad kutusu en çok 16 harf alıyor", function (d) { d.calistir(); d.olsun(d.pencere().bul("ad"), "Pencerede id'si \"ad\" olan bir yazı kutusu yok."); d.olsun(d.doldur("ad", "AbcdefghijAbcdefghijAbcdefghij"), "Kutuya yazılamadı: " + d.neden + "."); var n = d.pencere().bul("ad").yazi.length; d.olsun(n === 16, "Kutuya 30 harf yazıldı, " + n + " tanesi sığdı. En çok 16 olmalı."); });
dene("Güç 1 ile 10 arasında tam sayı", function (d) { d.calistir(); [[25, 10], [-4, 1], [4.6, 4]].forEach(function (x) { d.olsun(d.doldur("guc", x[0]), "Sayı alanına yazılamadı: " + d.neden + "."); var v = d.pencere().bul("guc").deger; d.olsun(v === x[1], "Güce " + x[0] + " yazıldı ve alan " + v + " oldu; " + x[1] + " olmalıydı. integer() ve limit(1, 10) gerekiyor."); }); });
dene("Kaydet ikisini de söylüyor", function (d) { d.calistir(); d.doldur("ad", "Ayla"); d.doldur("guc", 7); d.tikla("kaydet"); d.olsun(d.gordu("Ayla, güç 7"), "Ad Ayla, güç 7 girildi ama sohbette \"" + d.sonMesaj() + "\" yazdı."); });
```

## Yazdırma, seçtir
bravo: Üç seçenek, üç açıklama. Yanlış yazılacak hiçbir şey kalmadı.

Bu kartta sınıf bir yazı kutusuyla soruluyor. Oyuncu "savasci" yazdığı an açıklama boş kalıyor, çünkü tabloda öyle bir ad yok.

```javascript
sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
```

Sondaki `0` baştan seçili olan sıradır. Yazmazsan hiçbiri seçili gelmez ve değer boş olur. Her satır 16 piksel yer tutar, üç satır için 48.

Açıklama uzun bir cümle. `label` tek satırdır ve sığmazsa taşar. `text` satırlara böler, yüksekliğini de kendi bulur; ona `h` yazmazsın.

```gorev
1. `sinif` kutusunu `stringList` ile değiştir. Seçenekler tablodaki üç ad olsun, ilki seçili gelsin, yüksekliği `h(48)` olsun.
2. Açıklamanın `label`ini `text` yap. id'si `aciklama` kalsın.
```

```baslangic
var SINIF = {
    "Savaşçı": "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir.",
    "Okçu": "Uzaktan vurur, yakına sokulunca zorlanır.",
    "Büyücü": "Az canı vardır, bir büyüsüyle meydanı boşaltır."
};

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.textbox("Savaşçı").id("sinif").h(18);
    sag.label(SINIF["Savaşçı"]).id("aciklama").h(12);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        ctx.get("aciklama").label(SINIF[veri.getString("sinif")] || "");
    }
}
```

```cozum
var SINIF = {
    "Savaşçı": "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir.",
    "Okçu": "Uzaktan vurur, yakına sokulunca zorlanır.",
    "Büyücü": "Az canı vardır, bir büyüsüyle meydanı boşaltır."
};

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"]).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        ctx.get("aciklama").label(SINIF[veri.getString("sinif")] || "");
    }
}
```

```baska
var SINIF = {
    "Savaşçı": "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir.",
    "Okçu": "Uzaktan vurur, yakına sokulunca zorlanır.",
    "Büyücü": "Az canı vardır, bir büyüsüyle meydanı boşaltır."
};

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(Object.keys(SINIF)).id("sinif").selected(0).h(48);
    sag.text(SINIF["Savaşçı"]).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        ctx.get("aciklama").label(SINIF[veri.getString("sinif")] || "");
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir.",
    "Okçu": "Uzaktan vurur, yakına sokulunca zorlanır.",
    "Büyücü": "Az canı vardır, bir büyüsüyle meydanı boşaltır."
};

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"]).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"]).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        ctx.get("aciklama").label(SINIF[veri.getString("sinif")] || "");
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir.",
    "Okçu": "Uzaktan vurur, yakına sokulunca zorlanır.",
    "Büyücü": "Az canı vardır, bir büyüsüyle meydanı boşaltır."
};

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.label(SINIF["Savaşçı"]).id("aciklama").h(12);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var veri = ctx.getData();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        ctx.get("aciklama").label(SINIF[veri.getString("sinif")] || "");
    }
}
```

```ipucu
Köşeli parantez içine üç adı virgülle ayırarak yaz, sonra virgül ve `0`: `stringList(["...", "...", "..."], 0)`.
```

```denetim
dene("Sınıf listeden seçiliyor", function (d) { d.calistir(); var s = d.pencere().yer("sinif"); d.olsun(s.tur === "list", "\"sinif\" hâlâ bir yazı kutusu; oyuncu tabloda olmayan bir ad yazabilir. stringList kullan."); d.olsun(s.n.liste.join() === "Savaşçı,Okçu,Büyücü", "Listede şunlar var: " + s.n.liste.join(", ") + ". Tablodaki üç ad olmalı."); d.olsun(s.n.secili === 0, "Pencere açılınca hiçbir sınıf seçili değil. Listeden sonra 0 yaz."); });
dene("Seçince açıklama değişiyor", function (d) { d.calistir(); ["Okçu", "Büyücü", "Savaşçı"].forEach(function (a) { d.olsun(d.doldur("sinif", a), "Liste seçilemedi: " + d.neden + "."); d.olsun(d.pencere().yer("aciklama").n.goz === d.al("SINIF")[a], a + " seçildi ama açıklamada \"" + d.pencere().yer("aciklama").n.goz + "\" yazıyor."); }); });
dene("Açıklama karta sığıyor", function (d) { d.calistir(); var u = d.pencere(), a = u.yer("aciklama"); d.olsun(a.tur === "text", "Açıklama tek satıra yazılmış ve " + Math.round(u.yaziYeri("aciklama").w - 130) + " piksel dışarı taşıyor. label yerine text kullan."); });
```

## Dönen kahraman
bravo: Sınıf değişince kahraman da değişiyor. Üstünden sürükleyip çevirmeyi dene.

```javascript
kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);
```

- `position(0, 1, 0)` bakılan noktadır: ayaklardan 1 blok yukarı, yani gövde.
- `distance(3)` kaç bloktan bakıldığı. Sayı büyüdükçe figür küçülür.

İçine bir morph verirsin. `mappet.createMorph(...)` yazılı bir tariften morph yapar; `gorunus` fonksiyonu bunu senin için sarıyor.

Çok görülen tuzak `ui.morph(p.getMorph())` yazmaktır. İnsan görünüşündeki oyuncunun morph'u **yoktur**, `getMorph()` boş döner ve kutu bomboş kalır.

Bir de `editing()` var: figürün altına bir düzenleme düğmesi koyar, oyuncu morph'u değiştirebilir. Onu yalnız yetkilinin göreceği pencerede kullan. Oyuncuya göstermek için düz `morph` yeter.

```gorev
1. `main` içinde kartın soluna kahramanı koy: id'si `kahraman`, boyu `wh(90, 160)`, başlangıcı Savaşçı.
2. Handler'da sınıf seçilince kahramanın da morph'unu değiştir: `ctx.get("kahraman").morph(...)`.
```

```baslangic
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
    }
}
```

```cozum
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(p.getMorph()).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
    }
}
```

```ipucu
Handler'daki `ctx.get("kahraman")` boş dönüyorsa `main` içinde `.id("kahraman")` unutulmuştur.
```

```denetim
function deri(d) { var l = d.pencere().turden("morph"); d.olsun(l.length, "Kartta morph kutusu yok. kart.morph(gorunus(\"Savaşçı\")) ekle."); d.olsun(l[0].n.morph, "Morph kutusu var ama boş. İnsan görünüşündeki oyuncuda p.getMorph() boş döner; gorunus(...) kullan."); return (/skins\/([a-z]+)/.exec(l[0].n.morph.metin) || [])[1]; }
dene("Kahraman savaşçı olarak açılıyor", function (d) { d.calistir(); var x = deri(d); d.olsun(x === "muhafiz", "Kahraman \"" + x + "\" derisiyle açıldı; savaşçının derisi muhafiz."); var y = d.pencere().turden("morph")[0]; d.olsun(y.w > 30 && y.h > 60, "Morph kutusu " + y.w + " x " + y.h + " piksel; figür görünmüyor. wh(90, 160) ver."); });
dene("Sınıf değişince kahraman da değişiyor", function (d) { d.calistir(); deri(d); [["Okçu", "haydut"], ["Büyücü", "muhtar"], ["Savaşçı", "muhafiz"]].forEach(function (s) { d.doldur("sinif", s[0]); var x = deri(d); d.olsun(x === s[1], s[0] + " seçildi ama kahramanda hâlâ \"" + x + "\" derisi var. Handler'da ctx.get(\"kahraman\").morph(gorunus(sinif)) yaz."); }); });
dene("Kahraman listenin üstünü örtmüyor", function (d) { d.calistir(); d.olsun(d.doldur("sinif", "Büyücü"), "Liste seçilemedi: " + d.neden + "."); });
```

## Çubuk, simge ve kısayol
ortam: {"defter": {"xp": 40}, "defterGoster": true, "kontrol": [["pencereTus", 16, "Q'ya bas"]]}
bravo: Karakter kartın tamam. Fareyle üstünde gezin, bir de Q'ya bas.

Kartta üç eksik kaldı.

**Deneyim çubuğu.** `progress` 0 ile 1 arasında bir değer ister. `0.4` çubuğun yüzde kırkıdır. Tuzak burada: 40 yazarsan çubuk hep dolu görünür, çünkü 1'den büyük her sayı 1 sayılır. Deneyim 100 üzerindense yüze böl.

**Simge düğme.** `icon("close")` küçük bir çarpıdır. Üstünde yazı olmadığı için ne yaptığı `tooltip("...")` ile söylenir; fare üstünde durunca çıkar.

**Kısayol.** Pencerenin köküne bir tuş bağlarsın:

```javascript
ui.getCurrent().keybind(16, "kapat", "Kapat");
```

`16` Q tuşunun numarasıdır. Tuşa basılınca handler çalışır, `getLast()` değil **`getHotkey()`** dolu gelir.

```gorev
1. `sag` sütununun altına id'si `xp`, yüksekliği 8 olan bir çubuk ekle. Değeri oyuncunun defterindeki `xp` sayısından gelsin.
2. Kartın sağ üst köşesine `close` simgesi koy: `rx(1, -16)`, `wh(16, 16)`, id'si `kapat`, ipucu `Kapat (Q)`.
3. Q tuşunu bağla, numarası `16`. Handler'da hem simge hem tuş pencereyi kapatsın.
```

```baslangic
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var xp = p.getStates().getNumber("xp");
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");


    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```cozum
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var xp = p.getStates().getNumber("xp");
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    ui.getCurrent().keybind(16, "kapat", "Kapat");
    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");
    sag.progress(xp / 100).id("xp").h(8);

    kart.icon("close").id("kapat").rx(1, -16).wh(16, 16).tooltip("Kapat (Q)");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kapat" || ctx.getHotkey() === "kapat")
    {
        p.closeUI();
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```baska
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var xp = p.getStates().getNumber("xp");
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    ui.getCurrent().keybind(16, "kapat", "Kapat");
    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");
    sag.progress().id("xp").value(xp / 100).smooth(true).barColor(0xff55cc55).h(8);

    kart.icon("close").id("kapat").rx(1).wh(16, 16).anchor(1, 0).tooltip("Kapat (Q)", 3);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kapat" || ctx.getHotkey() === "kapat")
    {
        p.closeUI();
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var xp = p.getStates().getNumber("xp");
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    ui.getCurrent().keybind(16, "kapat", "Kapat");
    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");
    sag.progress(xp).id("xp").h(8);

    kart.icon("close").id("kapat").rx(1, -16).wh(16, 16).tooltip("Kapat (Q)");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kapat" || ctx.getHotkey() === "kapat")
    {
        p.closeUI();
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var xp = p.getStates().getNumber("xp");
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    ui.getCurrent().keybind(16, "kapat", "Kapat");
    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");
    sag.progress(xp / 100).id("xp").h(8);

    kart.icon("close").id("kapat").rx(1, -16).wh(16, 16).tooltip("Kapat (Q)");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kapat")
    {
        p.closeUI();
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```yanlis
var SINIF = {
    "Savaşçı": { deri: "muhafiz", soz: "Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir." },
    "Okçu": { deri: "haydut", soz: "Uzaktan vurur, yakına sokulunca zorlanır." },
    "Büyücü": { deri: "muhtar", soz: "Az canı vardır, bir büyüsüyle meydanı boşaltır." }
};

function gorunus(sinif)
{
    return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');
}

function main(c)
{
    var p = c.getSubject();
    var xp = p.getStates().getNumber("xp");
    var ui = mappet.createUI(c, "handler").background();
    var kart = ui.layout();

    ui.getCurrent().keybind(16, "kapat", "Kapat");
    kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);
    kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);

    var sag = kart.column(4);

    sag.getCurrent().x(100).w(130);
    sag.label("§lKarakter kartı").h(12);
    sag.textbox("Gezgin", 16).id("ad").h(18);
    sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);
    sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);
    sag.text(SINIF["Savaşçı"].soz).id("aciklama");
    sag.progress(xp / 100).id("xp").h(8);

    kart.icon("close").id("kapat").rx(1, -16).wh(16, 16);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    if (ctx.getLast() === "kapat" || ctx.getHotkey() === "kapat")
    {
        p.closeUI();
    }

    if (ctx.getLast() === "sinif")
    {
        var sinif = ctx.getData().getString("sinif");

        ctx.get("aciklama").label(SINIF[sinif].soz);
        ctx.get("kahraman").morph(gorunus(sinif));
    }
}
```

```ipucu
`xp` değişkeni `main` içinde hazır. Çubuğa `xp / 100` ver.
```

```ipucu
Handler'da iki soruyu `||` ile bağla: `ctx.getLast() === "kapat" || ctx.getHotkey() === "kapat"`.
```

```denetim
dene("Çubuk deneyim kadar dolu", function (d) { [40, 75].forEach(function (x) { d.oyuncu.getStates().setNumber("xp", x); d.calistir(); var l = d.pencere().turden("progress"); d.olsun(l.length && l[0].h > 0, "Kartta görünen bir çubuk yok. sag.progress(...) ekle, yüksekliğini de yaz."); d.olsun(Math.abs(l[0].n.oran - x / 100) < 0.01, "Deneyim " + x + " ama çubuk yüzde " + Math.round(l[0].n.oran * 100) + " dolu. Değer 0 ile 1 arasında olmalı: xp / 100."); }); });
dene("Simge kapatıyor ve ne yaptığını söylüyor", function (d) { d.calistir(); var k = d.pencere().yer("kapat"); d.olsun(k.tur === "icon", "id'si \"kapat\" olan parça bir simge değil. icon(\"close\") kullan."); d.olsun(k.n.ipGoz, "Simgenin ipucu yok; oyuncu ne yaptığını bilemez. tooltip(\"Kapat (Q)\") ekle."); d.olsun(d.tikla("kapat"), "Simgeye basılamadı: " + d.neden + "."); d.bekle(2); d.olsun(!d.arayuz(), "Simgeye basıldı ama pencere açık kaldı."); });
dene("Q tuşu da kapatıyor", function (d) { d.calistir(); d.pencereTus(16); d.bekle(2); d.olsun(!d.arayuz(), "Q'ya basıldı ama pencere açık kaldı. Tuşun adı getLast() ile değil getHotkey() ile gelir."); });
```

## Zor hali: ses ve efekt ayarları
ortam: {"defter": {"ayar_efekt": 0}, "defterGoster": true}
bravo: Anahtar değişti, deftere yazıldı, pencere bir dahaki sefere öyle açılacak.

Ayar ekranı üç anahtardır: Müzik, Efektler, Düğme sesi. `toggle("Müzik", true)` ikinci bilgi olarak açık mı kapalı mı başlayacağını alır. Değeri `getData().getBoolean(id)` ile okunur.

Pencereye özel ses için `sound` parçası var. Ekranda görünmez, yalnız çalar:

```javascript
// açılırken sessiz
ui.sound("").id("tik");

// istediğin an
ctx.get("tik").sound("minecraft:ui.button.click").play();
```

```gorev
1. `main`: tablodaki her ayar için bir anahtar koy. Oyuncunun kaydettiği hal ile açılsın; `acikMi` bunu söylüyor.
2. `handler`: değişen anahtarı `ayar_muzik` gibi bir adla deftere 1 ya da 0 olarak yaz.
3. Düğme sesi açıksa `tik` parçasıyla `minecraft:ui.button.click` sesini çal; kapalıysa çalma.
```

```baslangic
var AYAR = [
    { id: "muzik", ad: "Müzik" },
    { id: "efekt", ad: "Efektler" },
    { id: "ses", ad: "Düğme sesi" }
];

// Hiç kaydedilmemiş ayar açık sayılır.
function acikMi(p, id)
{
    var d = p.getStates();

    return !d.has("ayar_" + id) || d.getNumber("ayar_" + id) === 1;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(6);

    liste.getCurrent().rxy(0.5, 0.3).w(140).anchor(0.5, 0);
    liste.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    ui.sound("").id("tik");

    for (var i = 0; i < AYAR.length; i++)
    {
        liste.toggle(AYAR[i].ad, true).id(AYAR[i].id).h(14);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    var id = ctx.getLast();


}
```

```cozum
var AYAR = [
    { id: "muzik", ad: "Müzik" },
    { id: "efekt", ad: "Efektler" },
    { id: "ses", ad: "Düğme sesi" }
];

// Hiç kaydedilmemiş ayar açık sayılır.
function acikMi(p, id)
{
    var d = p.getStates();

    return !d.has("ayar_" + id) || d.getNumber("ayar_" + id) === 1;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(6);

    liste.getCurrent().rxy(0.5, 0.3).w(140).anchor(0.5, 0);
    liste.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    ui.sound("").id("tik");

    for (var i = 0; i < AYAR.length; i++)
    {
        liste.toggle(AYAR[i].ad, acikMi(p, AYAR[i].id)).id(AYAR[i].id).h(14);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    var id = ctx.getLast();

    for (var i = 0; i < AYAR.length; i++)
    {
        if (AYAR[i].id === id)
        {
            p.getStates().setNumber("ayar_" + id, ctx.getData().getBoolean(id) ? 1 : 0);
        }
    }

    if (acikMi(p, "ses"))
    {
        ctx.get("tik").sound("minecraft:ui.button.click").play();
    }
}
```

```yanlis
var AYAR = [
    { id: "muzik", ad: "Müzik" },
    { id: "efekt", ad: "Efektler" },
    { id: "ses", ad: "Düğme sesi" }
];

// Hiç kaydedilmemiş ayar açık sayılır.
function acikMi(p, id)
{
    var d = p.getStates();

    return !d.has("ayar_" + id) || d.getNumber("ayar_" + id) === 1;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(6);

    liste.getCurrent().rxy(0.5, 0.3).w(140).anchor(0.5, 0);
    liste.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    ui.sound("").id("tik");

    for (var i = 0; i < AYAR.length; i++)
    {
        liste.toggle(AYAR[i].ad, true).id(AYAR[i].id).h(14);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    var id = ctx.getLast();

    for (var i = 0; i < AYAR.length; i++)
    {
        if (AYAR[i].id === id)
        {
            p.getStates().setNumber("ayar_" + id, ctx.getData().getBoolean(id) ? 1 : 0);
        }
    }

    if (acikMi(p, "ses"))
    {
        ctx.get("tik").sound("minecraft:ui.button.click").play();
    }
}
```

```yanlis
var AYAR = [
    { id: "muzik", ad: "Müzik" },
    { id: "efekt", ad: "Efektler" },
    { id: "ses", ad: "Düğme sesi" }
];

// Hiç kaydedilmemiş ayar açık sayılır.
function acikMi(p, id)
{
    var d = p.getStates();

    return !d.has("ayar_" + id) || d.getNumber("ayar_" + id) === 1;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(6);

    liste.getCurrent().rxy(0.5, 0.3).w(140).anchor(0.5, 0);
    liste.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    ui.sound("").id("tik");

    for (var i = 0; i < AYAR.length; i++)
    {
        liste.toggle(AYAR[i].ad, acikMi(p, AYAR[i].id)).id(AYAR[i].id).h(14);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    var id = ctx.getLast();

    for (var i = 0; i < AYAR.length; i++)
    {
        if (AYAR[i].id === id)
        {
            p.getStates().setNumber("ayar_" + id, ctx.getData().getBoolean(id) ? 1 : 0);
        }
    }

    ctx.get("tik").sound("minecraft:ui.button.click").play();
}
```

```ipucu
Önce kaydet, sonra `acikMi(p, "ses")` diye sor. Tersini yaparsan sesi kapatan tıklama yine öter.
```

```denetim
dene("Anahtarlar kayıtlı haliyle açılıyor", function (d) { d.calistir(); var u = d.pencere(); [["muzik", true], ["efekt", false], ["ses", true]].forEach(function (x) { d.olsun(u.yer(x[0]).n.durum === x[1], "\"" + x[0] + "\" anahtarı " + (x[1] ? "açık" : "kapalı") + " gelmeliydi; defterdeki kayıt okunmamış. Anahtarın ikinci bilgisi acikMi(p, id) olsun."); }); }, { defter: { ayar_efekt: 0 } });
dene("Değişen ayar deftere yazılıyor", function (d) { d.calistir(); d.olsun(d.tikla("muzik"), "Müzik anahtarına basılamadı: " + d.neden + "."); d.olsun(d.puan("ayar_muzik") === 0 && d.oyuncu.getStates().has("ayar_muzik"), "Müzik kapatıldı ama defterde ayar_muzik 0 değil."); d.tikla("muzik"); d.olsun(d.puan("ayar_muzik") === 1, "Müzik yeniden açıldı ama defterde ayar_muzik 1 değil."); }, { defter: {} });
dene("Ses yalnız açıkken çalıyor", function (d) { d.calistir(); d.tikla("muzik"); d.olsun(d.ses().length === 1, "Düğme sesi açık; bir anahtara basınca bir ses çalmalıydı, " + d.ses().length + " ses çaldı."); d.temizle(); d.tikla("ses"); d.tikla("muzik"); d.olsun(!d.ses().length, "Düğme sesi kapatıldı ama ses hâlâ çalıyor."); }, { defter: {} });
```

## Kendi oyununda yap

```liste
- Karakter kartını kendi oyunumda açtım :: `karakter` adlı bir script oluştur, beşinci adımın kodunu yapıştır, kaydet ve F6'ya bas.
- Kahraman boş çıkmasın diye kendi derimi yazdım :: **Arayüzler** bölümünde bir morph parçası ekle, **Morph seç** ile derini bul, **Morph NBT'sini kopyala** ile metnini al. `createMorph` içine o metni yapıştır.
- Kahramanı fareyle çevirdim, tekerlekle yaklaştırdım :: Bu hareket yalnız senin ekranında olur, handler çalışmaz.
- Başka bir simge denedim :: `gear`, `save`, `search`, `add` ve `remove` işe yarar. Tanınmayan adda düğme boş çizilir.
```

## Son

- Seçenek belliyse `stringList`, iki halliyse `toggle`, sayıysa `trackpad`. Yazı kutusu en son çaredir.
- `label` tek satır, `text` çok satır. `text` yüksekliğini kendi bulur.
- `progress` 0 ile 1 arası ister.
- Kısayol `getHotkey()` ile gelir, düğme `getLast()` ile.

Kartı kurdun, ama oyuncunun yazdıkları handler'a nasıl ve **ne zaman** geliyor? Sıradaki derste o yolu izleyeceksin.
