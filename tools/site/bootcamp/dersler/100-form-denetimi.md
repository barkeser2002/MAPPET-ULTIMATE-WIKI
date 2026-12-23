# Form denetimi ve hata gösterme
slug: form-denetimi
seviye: zor
bolum: Arayüz
sure: 14
simge: shield
ozet: Yanlış girişi alanın altında göster, kararı her zaman sunucuda ver.
hedef: Klan formunu üç kuralla denetleyecek, hatayı kutunun altında gösterecek ve hileli bir isteği geri çevireceksin.

Klan formun ne yazılsa kabul ediyor: boş ad, kırk harf, `/op`. Kapıda bir **bekçi** gerekiyor.

Bekçinin iki işi var. Birincisi nazik olmak: neyin yanlış olduğunu alanın yanında söyler. İkincisi sıkı olmak: kural tutmuyorsa içeri almaz. Bu derste ikisini de yazacak, hangisinin gerçekten koruduğunu göreceksin.

## Neden yanlış, söyle
bravo: Oyuncu artık tahmin etmiyor. Neyin yanlış olduğunu kutunun hemen altında okuyor.

Denetimi ayrı bir fonksiyona koy: adı alsın, sorun varsa **nedenini yazı olarak** dönsün, sorun yoksa `null`.

```javascript
if (ad.length < 3)
{
    return "En az 3 harf";
}
```

Hatayı sohbete yazmak kolaydır ama pencere açıkken sohbet arkada, karanlıkta kalır. Formda bunun için boş bir yazı duruyor: `form.label("").id("uyari")`. Handler onu doldurur:

```javascript
ctx.get("uyari").label("§cEn az 3 harf");
```

Üçüncü kural için hazır bir kalıp: `/^[A-Za-z0-9_]+$/.test(ad)`. "Baştan sona yalnız harf, rakam ve alt çizgi mi?" diye sorar. Türkçe harflere de izin vermek istersen köşeli parantezin içine eklersin.

```gorev
1. `denetle(ad)`: 3 harften kısaysa `En az 3 harf`, 16 harften uzunsa `En çok 16 harf`, kalıba uymuyorsa `Yalnız harf, rakam ve _` dönsün. Sorun yoksa `null`.
2. `kur` basılınca adı denetle. Hata varsa `uyari` yazısına kırmızı koy ve **dur**. Yoksa klanı kur.
```

```baslangic
function denetle(ad)
{
    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed() || ctx.getLast() !== "kur")
    {
        return;
    }

    var ad = String(ctx.getData().getString("ad")).trim();

    p.send("§aKlan kuruldu: " + ad);
}
```

```cozum
function denetle(ad)
{
    if (ad.length < 3)
    {
        return "En az 3 harf";
    }

    if (ad.length > 16)
    {
        return "En çok 16 harf";
    }

    if (!/^[A-Za-z0-9_]+$/.test(ad))
    {
        return "Yalnız harf, rakam ve _";
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed() || ctx.getLast() !== "kur")
    {
        return;
    }

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    if (hata)
    {
        ctx.get("uyari").label("§c" + hata);
        return;
    }

    ctx.get("uyari").label("");
    p.send("§aKlan kuruldu: " + ad);
}
```

```yanlis
function denetle(ad)
{
    if (ad.length < 3)
    {
        return "En az 3 harf";
    }

    if (ad.length > 16)
    {
        return "En çok 16 harf";
    }

    if (!/^[A-Za-z0-9_]+$/.test(ad))
    {
        return "Yalnız harf, rakam ve _";
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed() || ctx.getLast() !== "kur")
    {
        return;
    }

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    if (hata)
    {
        ctx.get("uyari").label("§c" + hata);
    }

    p.send("§aKlan kuruldu: " + ad);
}
```

```yanlis
function denetle(ad)
{
    if (ad.length < 3)
    {
        return "En az 3 harf";
    }

    if (ad.length > 16)
    {
        return "En çok 16 harf";
    }

    if (!/^[A-Za-z0-9_]+$/.test(ad))
    {
        return "Yalnız harf, rakam ve _";
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed() || ctx.getLast() !== "kur")
    {
        return;
    }

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    if (hata)
    {
        p.send("§c" + hata);
        return;
    }

    p.send("§aKlan kuruldu: " + ad);
}
```

```yanlis
function denetle(ad)
{
    if (ad.length <= 3)
    {
        return "En az 3 harf";
    }

    if (ad.length > 16)
    {
        return "En çok 16 harf";
    }

    if (!/^[A-Za-z0-9_]+$/.test(ad))
    {
        return "Yalnız harf, rakam ve _";
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed() || ctx.getLast() !== "kur")
    {
        return;
    }

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    if (hata)
    {
        ctx.get("uyari").label("§c" + hata);
        return;
    }

    ctx.get("uyari").label("");
    p.send("§aKlan kuruldu: " + ad);
}
```

```ipucu
Hata yazıldıktan sonra klan yine kuruluyorsa `return` eksiktir.
```

```denetim
function dener(d, ad) { d.temizle(); d.doldur("ad", ad); d.tikla("kur"); return { uyari: d.pencere().bul("uyari").goz.replace(/§./g, ""), kuruldu: d.sohbet().some(function (m) { return /kuruldu/.test(m); }) }; }
dene("Üç yanlış ad geri çevriliyor", function (d) { d.calistir(); [["ab", "En az 3 harf"], ["", "En az 3 harf"], ["AbcdefghijAbcdefg", "En çok 16 harf"], ["kara kartal", "Yalnız harf, rakam ve _"]].forEach(function (x) { var s = dener(d, x[0]); d.olsun(!s.kuruldu, "\"" + x[0] + "\" adıyla klan kuruldu. Hata varsa return ile dur."); d.olsun(s.uyari === x[1], "\"" + x[0] + "\" yazılınca kutunun altında \"" + x[1] + "\" çıkmalıydı, \"" + (s.uyari || "boş") + "\" var."); }); });
dene("Sınırdaki adlar geçiyor", function (d) { d.calistir(); ["abc", "AbcdefghijAbcdef", "Kara_7"].forEach(function (x) { var s = dener(d, x); d.olsun(s.kuruldu, "\"" + x + "\" (" + x.length + " harf) kurallara uyuyor ama kabul edilmedi: " + s.uyari + "."); d.olsun(!s.uyari, "\"" + x + "\" kabul edildi ama altta hâlâ \"" + s.uyari + "\" yazıyor."); }); });
dene("Uyarı kırmızı", function (d) { d.calistir(); dener(d, "ab"); var y = d.pencere().bul("uyari").goz; d.olsun(/^§[c4]/.test(y), "Uyarı doğru ama kırmızı değil. Yazının önüne §c koy: \"§c\" + hata."); });
```

## Yazarken göster
bravo: Kutu düzelince düğme açılıyor. Oyuncu yanlış adla Kur'a basmayı deneyemiyor bile.

Oyuncu Kur'a basana kadar beklemek zorunda değil. Kutudaki yazı değişince de handler çalışır, o an denetleyebilirsin.

Düğmeyi kapatmak için:

```javascript
ctx.get("kur").enabled(false);
```

Kapalı düğme soluk görünür ve basılmaz. `enabled(!hata)` yazarsan tek satır iki işi de görür: hata varsa kapatır, yoksa açar.

```gorev
1. Form açılırken ad boş, o yüzden Kur düğmesi **kapalı** başlasın.
2. Handler her değişiklikte uyarıyı ve düğmeyi güncellesin. Ad uygunsa uyarı `§aUygun` yazsın.
3. Klan yine yalnız `kur` gelince kurulsun.
```

```baslangic
function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed() || ctx.getLast() !== "kur")
    {
        return;
    }

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    if (hata)
    {
        ctx.get("uyari").label("§c" + hata);
        return;
    }

    ctx.get("uyari").label("");
    p.send("§aKlan kuruldu: " + ad);
}
```

```cozum
function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        p.send("§aKlan kuruldu: " + ad);
    }
}
```

```yanlis
function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        p.send("§aKlan kuruldu: " + ad);
    }
}
```

```yanlis
function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");

    if (hata)
    {
        ctx.get("kur").enabled(false);
    }

    if (ctx.getLast() === "kur" && !hata)
    {
        p.send("§aKlan kuruldu: " + ad);
    }
}
```

```yanlis
function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 32).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (!hata)
    {
        p.send("§aKlan kuruldu: " + ad);
    }
}
```

```ipucu
Önceki adımdaki kapanış satırında `ctx.getLast() !== "kur"` da vardı. O soru kalırsa handler yazarken hiçbir şey yapmaz.
```

```denetim
function bak(d) { var u = d.pencere(); return { uyari: u.bul("uyari").goz.replace(/§./g, ""), acik: u.bul("kur").acik }; }
dene("Form açılınca Kur kapalı", function (d) { d.calistir(); d.olsun(!bak(d).acik, "Ad daha boşken Kur düğmesine basılabiliyor. Düğmeyi enabled(false) ile kur."); });
dene("Yazdıkça uyarı ve düğme değişiyor", function (d) { d.calistir(); [["ab", "En az 3 harf", false], ["Kurtlar", "Uygun", true], ["Kurt lar", "Yalnız harf, rakam ve _", false], ["Kurtlar", "Uygun", true]].forEach(function (x) { d.doldur("ad", x[0]); var s = bak(d); d.olsun(s.uyari === x[1], "Kutuya \"" + x[0] + "\" yazıldı; altında \"" + x[1] + "\" beklenirken \"" + (s.uyari || "boş") + "\" var."); d.olsun(s.acik === x[2], "Kutuda \"" + x[0] + "\" varken Kur düğmesi " + (s.acik ? "açık" : "kapalı") + "; " + (x[2] ? "açık" : "kapalı") + " olmalı."); }); });
dene("Klan yalnız Kur'a basınca kuruluyor", function (d) { d.calistir(); d.doldur("ad", "Kurtlar"); d.olsun(!d.gordu("kuruldu"), "Daha Kur'a basılmadan klan kuruldu."); d.olsun(d.tikla("kur"), "Uygun ad yazıldı ama düğmeye basılamadı: " + d.neden + "."); d.olsun(d.gordu("Klan kuruldu: Kurtlar"), "Kur'a basıldı ama klan kurulmadı."); });
dene("Uyarının rengi doğru", function (d) { d.calistir(); d.doldur("ad", "ab"); d.olsun(/^§[c4]/.test(d.pencere().bul("uyari").goz), "Hata yazısı kırmızı değil. Önüne §c koy: \"§c\" + hata."); d.doldur("ad", "Kurtlar"); d.olsun(/^§[a2]/.test(d.pencere().bul("uyari").goz), "\"Uygun\" yazısı yeşil değil. Yazı §aUygun olmalı."); });
```

## Hangisi korur?
Şimdi aynı denetim iki yerde duruyor: düğmeyi kapatıyorsun, bir de `kur` gelince yeniden bakıyorsun. Birini silmen gerekse hangisi kalmalı?

```secenek
- [ ] Düğmeyi kapatan satır. Basılamayan düğmeden istek gelmez. :: Düğme oyuncunun bilgisayarında kapalı. Değiştirilmiş bir oyun, düğmeye hiç basmadan aynı mektubu yollayabilir.
- [x] Handler'daki `!hata` sorusu, çünkü sunucuda çalışır. :: Doğru. Düğmeyi kapatmak yalnız kolaylıktır, oyuncuya yol gösterir. Kapıyı tutan sunucudaki sorudur.
- [ ] Fark etmez, ikisi de aynı işi yapıyor. :: Dürüst oyuncuda fark etmez. Hile yapan için düğmenin hiçbir önemi yoktur.
```

## Hileli mektup
ortam: {"kontrol": ["paket"], "paketler": [["Hileli: ad \"x\", Kur", {"ad": "x", "renk": "Kırmızı", "renk.index": 0, "kur": 2}, "kur"], ["Hileli: 99. renk", {"ad": "Kurtlar", "renk": "Altın", "renk.index": 99, "kur": 2}, "kur"]]}
bravo: İki hileli mektup da geri döndü. Listede olmayan renk, kısa ad, hiçbiri geçemiyor.

Oyunun altında iki yeni düğme var. İkisi de değiştirilmiş bir oyunun yollayacağı mektubu yollar: biri kapalı düğmeye basılmış gibi yapar, öteki listede olmayan 99. rengi seçer.

Aşağıdaki kod düğmenin kapalı olmasına güveniyor. Önce çalıştır, hileli düğmelere bas ve olana bak.

Listeden gelen sıra da oyuncudan gelir. Tabloda karşılığı var mı diye sorman gerekir: `KOD[renk]` yoksa o renk yoktur.

```gorev
`kur` gelince sunucuda iki şeyi denetle:

1. Ad `denetle` fonksiyonundan geçiyor mu? Geçmiyorsa uyarıyı yaz ve dur.
2. Renk tabloda var mı? Yoksa `Geçersiz renk` yaz ve dur.
```

```baslangic
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var renk = ctx.getData().getInt("renk.index");
    var hata = denetle(ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    // Düğme kapalıyken nasılsa basılamaz.
    if (ctx.getLast() === "kur")
    {
        p.send("Klan kuruldu: " + KOD[renk] + ad);
    }
}
```

```cozum
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var renk = ctx.getData().getInt("renk.index");
    var hata = denetle(ad);

    if (!hata && !KOD[renk])
    {
        hata = "Geçersiz renk";
    }

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        p.send("Klan kuruldu: " + KOD[renk] + ad);
    }
}
```

```baska
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var renk = ctx.getData().getInt("renk.index");
    var hata = denetle(ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() !== "kur" || hata)
    {
        return;
    }

    if (renk < 0 || renk >= KOD.length)
    {
        ctx.get("uyari").label("§cGeçersiz renk");
        return;
    }

    p.send("Klan kuruldu: " + KOD[renk] + ad);
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var renk = ctx.getData().getInt("renk.index");
    var hata = denetle(ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        p.send("Klan kuruldu: " + KOD[renk] + ad);
    }
}
```

```yanlis
var RENK = ["Kırmızı", "Mavi", "Yeşil"];
var KOD = ["§c", "§9", "§a"];

function denetle(ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.12).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.stringList(RENK, 0).id("renk").h(48);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var renk = ctx.getData().getInt("renk.index");
    var hata = denetle(ad);

    if (!hata && !KOD[renk])
    {
        hata = "Geçersiz renk";
    }

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur")
    {
        p.send("Klan kuruldu: " + KOD[renk] + ad);
    }
}
```

```ipucu
Kutunun 16 harf sınırı da hileliyi durdurmaz; o sınır da oyuncunun ekranındadır. `denetle` içindeki kural kalsın.
```

```denetim
function hile(d, ad, renk) { d.temizle(); d.paket({ ad: ad, renk: "?", "renk.index": renk, kur: 2 }, "kur"); return d.sohbet().join(" "); }
dene("Kapalı düğmenin mektubu geçmiyor", function (d) { d.calistir(); [["x", 0], ["AbcdefghijAbcdefghij", 1], ["/op ben", 2]].forEach(function (x) { var s = hile(d, x[0], x[1]); d.olsun(!/kuruldu/.test(s), "Hileli istemci \"" + x[0] + "\" adını yolladı ve klan kuruldu. kur gelince hatayı sunucuda da sor."); }); });
dene("Listede olmayan renk geçmiyor", function (d) { d.calistir(); [99, -1, 3].forEach(function (r) { var s = hile(d, "Kurtlar", r); d.olsun(!/kuruldu/.test(s), r + ". renk yollandı ve \"" + s + "\" yazdı. Tabloda olmayan rengi geri çevir."); d.olsun(/Geçersiz renk/.test(d.pencere().bul("uyari").goz), "Geçersiz renk gelince uyarıda \"" + d.pencere().bul("uyari").goz.replace(/§./g, "") + "\" yazıyor."); }); });
dene("Dürüst oyuncu klanını kuruyor", function (d) { d.calistir(); d.doldur("ad", "Kurtlar"); d.doldur("renk", "Mavi"); d.olsun(d.tikla("kur"), "Kur'a basılamadı: " + d.neden + "."); d.olsun(/§9Kurtlar/.test(d.sohbet().join(" ")), "Mavi Kurtlar kurulmalıydı, \"" + d.sonMesaj() + "\" yazdı."); });
```

## Aynı adı iki kişi istedi
ortam: {"oyuncular": ["Ece"], "kontrol": ["paket"], "paketler": [["Ece de Kurtlar adını alsın", {"ad": "Kurtlar", "kur": 2}, "kur", "Ece"]]}
bravo: Önce basan aldı, öteki uyarısını gördü. Büyük küçük harf oyunu da işe yaramadı.

İki oyuncu aynı anda formu açtı, ikisi de `Kurtlar` yazdı. İkisinin de ekranında "Uygun" yazıyor. Hangisi alacak?

**Önce basan.** Bunun için alınan adları sunucu defterine yazarsın ve soruyu **Kur geldiği anda** sorarsın. Yazarken sormak yetmez, çünkü arada geçen saniyede ad gidebilir.

Bir ayrıntı: `Kurtlar` ile `kurtlar` aynı ad sayılsın. Anahtarı küçük harfe çevirip yaz: `"klan_" + ad.toLowerCase()`.

```gorev
1. `denetle(c, ad)` içine dördüncü kuralı ekle: sunucu defterinde bu adın anahtarı varsa `Bu ad alındı` dön.
2. Klan kurulunca anahtarı sunucu defterine yaz, değeri kuran oyuncunun adı olsun.
```

```baslangic
function anahtar(ad)
{
    return "klan_" + ad.toLowerCase();
}

function denetle(c, ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(c, ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        p.closeUI();
        c.send("§a" + p.getName() + ", " + ad + " klanını kurdu");
    }
}
```

```cozum
function anahtar(ad)
{
    return "klan_" + ad.toLowerCase();
}

function denetle(c, ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";
    if (c.getServer().getStates().has(anahtar(ad))) return "Bu ad alındı";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(c, ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        c.getServer().getStates().setString(anahtar(ad), p.getName());
        p.closeUI();
        c.send("§a" + p.getName() + ", " + ad + " klanını kurdu");
    }
}
```

```yanlis
function anahtar(ad)
{
    return "klan_" + ad;
}

function denetle(c, ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";
    if (c.getServer().getStates().has(anahtar(ad))) return "Bu ad alındı";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(c, ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        c.getServer().getStates().setString(anahtar(ad), p.getName());
        p.closeUI();
        c.send("§a" + p.getName() + ", " + ad + " klanını kurdu");
    }
}
```

```yanlis
function anahtar(ad)
{
    return "klan_" + ad.toLowerCase();
}

function denetle(c, ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(c, ad);

    if (!hata && ctx.getLast() === "ad" && c.getServer().getStates().has(anahtar(ad)))
    {
        hata = "Bu ad alındı";
    }

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        c.getServer().getStates().setString(anahtar(ad), p.getName());
        p.closeUI();
        c.send("§a" + p.getName() + ", " + ad + " klanını kurdu");
    }
}
```

```yanlis
function anahtar(ad)
{
    return "klan_" + ad.toLowerCase();
}

function denetle(c, ad)
{
    if (ad.length < 3) return "En az 3 harf";
    if (ad.length > 16) return "En çok 16 harf";
    if (!/^[A-Za-z0-9_]+$/.test(ad)) return "Yalnız harf, rakam ve _";
    if (c.getServer().getStates().has(anahtar(ad))) return "Bu ad alındı";

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.25).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);
    form.textbox("", 16).id("ad").h(18);
    form.label("").id("uyari").h(12);
    form.button("Kur").id("kur").h(18).enabled(false);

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

    var ad = String(ctx.getData().getString("ad")).trim();
    var hata = denetle(c, ad);

    ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");
    ctx.get("kur").enabled(!hata);

    if (ctx.getLast() === "kur" && !hata)
    {
        p.getStates().setString(anahtar(ad), p.getName());
        p.closeUI();
        c.send("§a" + p.getName() + ", " + ad + " klanını kurdu");
    }
}
```

```ipucu
Oyuncunun defteri yalnız kendisinindir. Herkesin göreceği bilgi `c.getServer().getStates()` içine yazılır.
```

```denetim
function kur(d, ad, kim) { d.doldur("ad", ad, kim); return d.tikla("kur", kim); }
function kisi(d) { return d.ortam.sunucu.getPlayer("Ece"); }
dene("İkinci gelen aynı adı alamıyor", function (d) { d.calistir(); d.olsun(kur(d, "Kurtlar"), "Kur'a basılamadı: " + d.neden + "."); d.bekle(2); d.ortam.tetikle("main", kisi(d)); d.doldur("ad", "Kurtlar", kisi(d)); var y = d.pencere(kisi(d)).bul("uyari").goz.replace(/§./g, ""); d.olsun(y === "Bu ad alındı", "Kurtlar alındıktan sonra Ece de Kurtlar yazdı ve \"" + y + "\" gördü."); }, { oyuncular: ["Ece"] });
dene("Büyük küçük harf fark etmiyor", function (d) { d.calistir(); kur(d, "Kurtlar"); d.bekle(2); d.ortam.tetikle("main", kisi(d)); d.doldur("ad", "KURTLAR", kisi(d)); d.olsun(!d.tikla("kur", kisi(d)), "Kurtlar alınmışken Ece KURTLAR adıyla ikinci bir klan kurabildi. Anahtarı küçük harfe çevir."); }, { oyuncular: ["Ece"] });
dene("İkisi de yazmışken önce basan alıyor", function (d) { d.calistir(); d.ortam.tetikle("main", kisi(d)); d.doldur("ad", "Kurtlar"); d.doldur("ad", "Kurtlar", kisi(d)); d.tikla("kur", kisi(d)); d.temizle(); d.tikla("kur"); d.olsun(!d.gordu("klanını kurdu"), "Ece Kurtlar'ı senden önce aldı, sonra sen Kur'a bastın ve sen de kurdun. Soruyu Kur geldiği anda da sor."); d.olsun(/Bu ad alındı/.test(d.pencere().bul("uyari").goz), "Ad artık alınmış, ama pencerede \"Bu ad alındı\" yazmıyor."); }, { oyuncular: ["Ece"] });
function alinan(d) { var s = d.ortam.defter._.d; return Object.keys(s).filter(function (k) { return /kurtlar/i.test(k); }).map(function (k) { return String(s[k]); }); }
dene("Ad yazılırken kapanmıyor", function (d) { d.calistir(); d.doldur("ad", "Kurtlar"); d.olsun(!alinan(d).length, "Kutuya Kurtlar yazıldı, daha Kur'a basılmadan ad sunucu defterine geçti. Adı yalnız kur gelince, klan kurulurken yaz."); d.tikla("kur"); d.olsun(d.gordu("klanını kurdu"), "Boştaki Kurtlar adı yazılıp Kur'a basıldı ama klan kurulmadı."); }, { oyuncular: ["Ece"] });
dene("Defterde kuranın adı var", function (d) { d.calistir(); kur(d, "Kurtlar"); var a = alinan(d); d.olsun(a.length, "Klan kuruldu ama sunucu defterinde Kurtlar için bir anahtar yok."); d.olsun(a[0] === d.oyuncu.getName(), "Klanı " + d.oyuncu.getName() + " kurdu ama sunucu defterinde \"" + a[0] + "\" yazıyor. Değer kuran oyuncunun adı olsun: p.getName()."); }, { oyuncular: ["Ece"] });
```

## Zor hali: kurallar tabloda
bravo: Yeni kural tek satır, yeni alan da birkaç satır. Handler'a bir daha dokunmayacaksın.

Forma slogan da eklendi. Her alan için ayrı `if` yazarsan handler uzar gider. Kuralları tabloya al: her alanın adı, altında kuralları. Kural iki parçadır: **hata yazısı** ve **uygun mu** fonksiyonu.

```javascript
ad: [
    ["En az 3 harf", function (v) { return v.length >= 3; }]
]
```

Her alanın uyarısı kendi altında durur, id'si `uyari_ad` ve `uyari_slogan` gibi alanın adından çıkar.

```gorev
1. `ilkHata(alan, deger)`: o alanın kurallarını sırayla sor, ilk tutmayanın yazısını dön. Hepsi tutuyorsa `null`.
2. Handler'da `KURAL` tablosundaki bütün alanları gez: hatayı `uyari_` + alan yazısına koy. Hiç hata yoksa düğmeyi aç, `kur` geldiyse kur.
```

```baslangic
var KURAL = {
    ad: [
        ["En az 3 harf", function (v) { return v.length >= 3; }],
        ["En çok 16 harf", function (v) { return v.length <= 16; }],
        ["Yalnız harf, rakam ve _", function (v) { return /^[A-Za-z0-9_]+$/.test(v); }]
    ],
    slogan: [
        ["Slogan boş olamaz", function (v) { return v.length > 0; }],
        ["En çok 24 harf", function (v) { return v.length <= 24; }]
    ]
};

function ilkHata(alan, deger)
{
    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.15).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);

    for (var alan in KURAL)
    {
        form.textbox("", 64).id(alan).h(18).tooltip(alan);
        form.label("").id("uyari_" + alan).h(12);
    }

    form.button("Kur").id("kur").h(18).enabled(false);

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

    var veri = ctx.getData();
    var temiz = true;

    ctx.get("kur").enabled(temiz);

    if (temiz && ctx.getLast() === "kur")
    {
        p.send("§aKlan kuruldu: " + veri.getString("ad"));
    }
}
```

```cozum
var KURAL = {
    ad: [
        ["En az 3 harf", function (v) { return v.length >= 3; }],
        ["En çok 16 harf", function (v) { return v.length <= 16; }],
        ["Yalnız harf, rakam ve _", function (v) { return /^[A-Za-z0-9_]+$/.test(v); }]
    ],
    slogan: [
        ["Slogan boş olamaz", function (v) { return v.length > 0; }],
        ["En çok 24 harf", function (v) { return v.length <= 24; }]
    ]
};

function ilkHata(alan, deger)
{
    for (var i = 0; i < KURAL[alan].length; i++)
    {
        if (!KURAL[alan][i][1](deger))
        {
            return KURAL[alan][i][0];
        }
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.15).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);

    for (var alan in KURAL)
    {
        form.textbox("", 64).id(alan).h(18).tooltip(alan);
        form.label("").id("uyari_" + alan).h(12);
    }

    form.button("Kur").id("kur").h(18).enabled(false);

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

    var veri = ctx.getData();
    var temiz = true;

    for (var alan in KURAL)
    {
        var hata = ilkHata(alan, String(veri.getString(alan)).trim());

        ctx.get("uyari_" + alan).label(hata ? "§c" + hata : "");

        if (hata)
        {
            temiz = false;
        }
    }

    ctx.get("kur").enabled(temiz);

    if (temiz && ctx.getLast() === "kur")
    {
        p.send("§aKlan kuruldu: " + veri.getString("ad"));
    }
}
```

```yanlis
var KURAL = {
    ad: [
        ["En az 3 harf", function (v) { return v.length >= 3; }],
        ["En çok 16 harf", function (v) { return v.length <= 16; }],
        ["Yalnız harf, rakam ve _", function (v) { return /^[A-Za-z0-9_]+$/.test(v); }]
    ],
    slogan: [
        ["Slogan boş olamaz", function (v) { return v.length > 0; }],
        ["En çok 24 harf", function (v) { return v.length <= 24; }]
    ]
};

function ilkHata(alan, deger)
{
    for (var i = 0; i < KURAL[alan].length; i++)
    {
        if (!KURAL[alan][i][1](deger))
        {
            return KURAL[alan][i][0];
        }
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.15).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);

    for (var alan in KURAL)
    {
        form.textbox("", 64).id(alan).h(18).tooltip(alan);
        form.label("").id("uyari_" + alan).h(12);
    }

    form.button("Kur").id("kur").h(18).enabled(false);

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

    var veri = ctx.getData();
    var temiz = true;

    for (var alan in KURAL)
    {
        var hata = ilkHata(alan, String(veri.getString(alan)).trim());

        ctx.get("uyari_" + alan).label(hata ? "§c" + hata : "");

        temiz = !hata;
    }

    ctx.get("kur").enabled(temiz);

    if (temiz && ctx.getLast() === "kur")
    {
        p.send("§aKlan kuruldu: " + veri.getString("ad"));
    }
}
```

```yanlis
var KURAL = {
    ad: [
        ["En az 3 harf", function (v) { return v.length >= 3; }],
        ["En çok 16 harf", function (v) { return v.length <= 16; }],
        ["Yalnız harf, rakam ve _", function (v) { return /^[A-Za-z0-9_]+$/.test(v); }]
    ],
    slogan: [
        ["Slogan boş olamaz", function (v) { return v.length > 0; }],
        ["En çok 24 harf", function (v) { return v.length <= 24; }]
    ]
};

function ilkHata(alan, deger)
{
    for (var i = 0; i < KURAL[alan].length; i++)
    {
        if (!KURAL[alan][i][1](deger))
        {
            return KURAL[alan][i][0];
        }

        return null;
    }
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var form = ui.column(4);

    form.getCurrent().rxy(0.5, 0.15).w(160).anchor(0.5, 0);
    form.label("§lKlan kur").h(12);

    for (var alan in KURAL)
    {
        form.textbox("", 64).id(alan).h(18).tooltip(alan);
        form.label("").id("uyari_" + alan).h(12);
    }

    form.button("Kur").id("kur").h(18).enabled(false);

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

    var veri = ctx.getData();
    var temiz = true;

    for (var alan in KURAL)
    {
        var hata = ilkHata(alan, String(veri.getString(alan)).trim());

        ctx.get("uyari_" + alan).label(hata ? "§c" + hata : "");

        if (hata)
        {
            temiz = false;
        }
    }

    ctx.get("kur").enabled(temiz);

    if (temiz && ctx.getLast() === "kur")
    {
        p.send("§aKlan kuruldu: " + veri.getString("ad"));
    }
}
```

```ipucu
`temiz` baştan `true` olsun, tek bir hata onu `false` yapsın. Her alanda yeniden yazarsan son alan öncekilerin hatasını siler.
```

```ipucu
`return null` döngünün **dışında** durmalı. İçinde durursa yalnız ilk kural sorulur.
```

```denetim
function uyari(d, a) { return d.pencere().bul("uyari_" + a).goz.replace(/§./g, ""); }
dene("Her alanın hatası kendi altında", function (d) { d.calistir(); d.doldur("ad", "kara kartal"); d.olsun(uyari(d, "ad") === "Yalnız harf, rakam ve _", "Ad \"kara kartal\" iken altında \"" + (uyari(d, "ad") || "boş") + "\" yazıyor."); d.olsun(uyari(d, "slogan") === "Slogan boş olamaz", "Slogan boşken altında \"" + (uyari(d, "slogan") || "boş") + "\" yazıyor."); });
dene("Bir alan bile yanlışsa klan kurulmuyor", function (d) { d.calistir(); d.doldur("ad", "ab"); d.doldur("slogan", "Hep ileri"); d.paket({ kur: 2 }, "kur"); d.olsun(!d.gordu("kuruldu"), "Ad iki harf, slogan uygun. Klan yine de kuruldu; son alan öncekinin hatasını silmiş."); d.doldur("ad", "Kurtlar"); d.olsun(d.tikla("kur"), "İki alan da uygun ama düğmeye basılamadı: " + d.neden + "."); d.olsun(d.gordu("Klan kuruldu: Kurtlar"), "İki alan da uygun ama klan kurulmadı."); });
dene("Tabloya eklenen kural çalışıyor", function (d) { d.al("KURAL").slogan.push(["Ünlemle bitmeli", function (v) { return /!$/.test(v); }]); d.calistir(); d.doldur("ad", "Kurtlar"); d.doldur("slogan", "Hep ileri"); d.olsun(uyari(d, "slogan") === "Ünlemle bitmeli", "Tabloya yeni bir kural eklendi ama uygulanmadı. ilkHata bütün satırları sormalı."); });
```

## Kendi oyununda yap

```liste
- Formu kendi oyunumda açıp boş, kısa ve boşluklu ad denedim :: Uyarı her değişiklikte, yazmayı bıraktıktan kısa süre sonra değişmeli.
- Kapalı düğmeye bastım :: Basılmıyor ve soluk duruyorsa `enabled(false)` işini yapıyor demektir.
- Bir arkadaşımla aynı adı aynı anda denedim :: Yalnız biriniz kurabilmeli. İki klan da kurulduysa anahtarı sunucu defterine yazdığına bak.
```

## Son

- Denetim fonksiyonu ya nedeni döner ya `null`. Aynı fonksiyon hem uyarıyı hem kararı besler.
- Hata, alanın yanında durur. Düğmeyi kapatmak yol gösterir, korumaz.
- Asıl soru `kur` geldiği anda sunucuda sorulur. Listeden gelen sıra bile denetlenir.

Bu derste penceredeki yazıları kapatmadan değiştirdin. Sıradaki derste bunu ileri götüreceksin: başka bir oyuncunun yaptığı, senin açık pencerende de görünecek.
