# Geçiş tablosu
slug: gecis-tablosu
seviye: zor
bolum: Durum makinesi
sure: 14
simge: map
ozet: Hangi olay hangi halden nereye götürür? Cevap if zincirinde değil, tek tabloda dursun.
hedef: Bir muhafızı "sakin, tetikte, kovalıyor, dönüyor" halleri arasında tablodan yürüteceksin.

Metro haritasını düşün. Hangi istasyondan hangi hatla nereye gidileceği tek kâğıtta yazar. Yeni istasyon açılınca makinistler yeniden eğitilmez, haritaya bir satır eklenir.

Kapıda tek olay vardı: düğmeye basmak. Muhafızda çok olay var: birini **gördü**, o kişi **yaklaştı**, sonra gözden **kayboldu**, muhafız yerine **vardı**. Aynı olay her halde aynı şeyi yapmaz. Bu yüzden iki şeyi birlikte sorman gerekir: hangi haldeyim, ne oldu?

## Zinciri tabloya dök
bravo: On altı satırlık zincir iki satıra indi. Muhafızın bütün davranışı artık tek bakışta okunuyor.

`olayGeldi(hal, olay)` yeni hali veriyor. Doğru çalışıyor ama okumak için her satırı gezmen gerekiyor.

Aynı bilgi bir tabloya sığar. Dış anahtar hal, iç anahtar olaydır: `GECIS.sakin.gordu` değeri `"tetikte"` olur. Değişkenle okurken köşeli parantez kullanırsın: `GECIS[hal][olay]`.

```gorev
Zincirdeki bütün geçişleri `GECIS` tablosuna taşı. `olayGeldi` tabloya baksın, tabloda karşılığı yoksa eski hali geri versin.
```

```baslangic
var GECIS = {
    sakin: { gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    if (hal === "sakin")
    {
        if (olay === "gordu") return "tetikte";
    }
    else if (hal === "tetikte")
    {
        if (olay === "yaklasti") return "kovaliyor";
        if (olay === "kayboldu") return "sakin";
    }
    else if (hal === "kovaliyor")
    {
        if (olay === "kayboldu") return "donuyor";
    }
    else if (hal === "donuyor")
    {
        if (olay === "vardi") return "sakin";
        if (olay === "gordu") return "tetikte";
    }

    return hal;
}

function main(c)
{
    var hal = "sakin",
        gelen = ["gordu", "yaklasti", "kayboldu", "vardi"];

    for (var i = 0; i < gelen.length; i++)
    {
        hal = olayGeldi(hal, gelen[i]);
        c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);
    }
}
```

```adimlar
1. `GECIS` tablosuna üç satır daha ekle: `tetikte`, `kovaliyor`, `donuyor`. Satır aralarına virgül koy.
2. `olayGeldi` içindeki bütün `if` satırlarını sil.
3. Yerine tek satır yaz: `return GECIS[hal][olay] || hal;`
4. **Çalıştır**'a bas. Sohbette dört olay ve dört yeni hal görünür.
```

```cozum
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    return GECIS[hal][olay] || hal;
}

function main(c)
{
    var hal = "sakin",
        gelen = ["gordu", "yaklasti", "kayboldu", "vardi"];

    for (var i = 0; i < gelen.length; i++)
    {
        hal = olayGeldi(hal, gelen[i]);
        c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);
    }
}
```

```baska
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    var satir = GECIS[hal];

    if (!satir || !satir[olay]) return hal;

    return satir[olay];
}

function main(c)
{
    var hal = "sakin",
        gelen = ["gordu", "yaklasti", "kayboldu", "vardi"];

    for (var i = 0; i < gelen.length; i++)
    {
        hal = olayGeldi(hal, gelen[i]);
        c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);
    }
}
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    return GECIS[hal][olay];
}

function main(c)
{
    var hal = "sakin",
        gelen = ["gordu", "yaklasti", "kayboldu", "vardi"];

    for (var i = 0; i < gelen.length; i++)
    {
        hal = olayGeldi(hal, gelen[i]);
        c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);
    }
}
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    return GECIS.hal.olay || hal;
}

function main(c)
{
    var hal = "sakin",
        gelen = ["gordu", "yaklasti", "kayboldu", "vardi"];

    for (var i = 0; i < gelen.length; i++)
    {
        hal = olayGeldi(hal, gelen[i]);
        c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);
    }
}
```

```ipucu
`donuyor` halinin iki çıkışı var: `donuyor: { vardi: "sakin", gordu: "tetikte" }`
```

```ipucu
Nokta ile yazarsan (`GECIS.hal`) adı gerçekten "hal" olan satırı arar. Kutunun içindekini aramak için köşeli parantez gerekir: `GECIS[hal][olay] || hal`
```

```denetim
dene("Altı geçiş de tabloda", function (d) { [["sakin", "gordu", "tetikte"], ["tetikte", "yaklasti", "kovaliyor"], ["tetikte", "kayboldu", "sakin"], ["kovaliyor", "kayboldu", "donuyor"], ["donuyor", "vardi", "sakin"], ["donuyor", "gordu", "tetikte"]].forEach(function (s) { var y = d.fonk("olayGeldi", s[0], s[1]); d.olsun(y === s[2], s[0] + " halinde " + s[1] + " olunca " + s[2] + " beklenir, gelen: " + y); }); });
dene("Tabloda olmayan olay hali değiştirmiyor", function (d) { var y = d.fonk("olayGeldi", "sakin", "vardi"); d.olsun(y === "sakin", "sakin halinde vardi olayının karşılığı yok. Eski hal (sakin) geri gelmeliydi, gelen: " + y); });
dene("Karar zincirden değil tablodan geliyor", function (d, kod) { var t = d.al("GECIS") || {}; d.olsun(t.tetikte && t.kovaliyor && t.donuyor, "GECIS tablosunda tetikte, kovaliyor ve donuyor satırları da olmalı."); d.olsun(kod.say("IfStatement") <= 2, "olayGeldi içinde hâlâ " + kod.say("IfStatement") + " tane if var. Tablo dolunca zincire gerek kalmaz."); });
```

## Beklenmeyeni yazdır
bravo: Tablodaki boşluk artık kendini belli ediyor. Günlüğe bakan herkes hangi geçişin eksik olduğunu görür.

`|| hal` işini gördü ama bir şeyi sakladı. Oyuncu bir anda muhafızın dibinde belirirse `yaklasti` olayı `sakin` halindeyken gelir. Tabloda bu yok, muhafız yerinden kıpırdamaz ve **hiçbir yerde bir iz kalmaz**.

Eksik geçiş iki şeyden biridir: ya gerçekten önemsizdir ya da tabloda unuttuğun bir satırdır. Hangisi olduğuna karar verebilmen için görmen gerekir. Bunu Mappet günlüğüne yaz: `mappet.getLogger().debug("...")`. Oyunda bu satırlar **Loglar** panelinde durur, oyuncular görmez.

```gorev
`olayGeldi` tabloda karşılık bulamayınca günlüğe `sakin halinde vardi beklenmiyor` gibi bir satır yazsın ve yine eski hali versin.
```

```baslangic
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    return GECIS[hal][olay] || hal;
}

function main(c)
{
    c.send("§e" + olayGeldi("sakin", "gordu"));
    c.send("§e" + olayGeldi("sakin", "yaklasti"));
    c.send("§e" + olayGeldi("kovaliyor", "vardi"));
}
```

```adimlar
1. Tek satırı ikiye böl. Önce oku: `var yeni = GECIS[hal] && GECIS[hal][olay];`
2. Bulduysan ver: `if (yeni) return yeni;`
3. Bulamadıysan yaz: `mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");`
4. En altta `return hal;` kalsın. **Çalıştır**'a bas, sohbette iki **AYRINTI** satırı çıkar.
```

```cozum
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function main(c)
{
    c.send("§e" + olayGeldi("sakin", "gordu"));
    c.send("§e" + olayGeldi("sakin", "yaklasti"));
    c.send("§e" + olayGeldi("kovaliyor", "vardi"));
}
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    if (!GECIS[hal][olay]) return hal;

    return GECIS[hal][olay];
}

function main(c) { c.send(olayGeldi("sakin", "yaklasti")); }
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    if (!yeni) return hal;

    return yeni;
}

function main(c) { c.send(olayGeldi("sakin", "yaklasti")); }
```

```ipucu
`GECIS[hal] && GECIS[hal][olay]` önce satırın var olduğuna bakar. Yanlış yazılmış bir hal adı gelirse script durmaz, `undefined` gelir ve günlüğe düşer.
```

```ipucu
Günlük satırı `if (yeni) return yeni;` satırının altında dursun. Üstünde durursa doğru geçişleri de yazar.
```

```denetim
dene("Eksik geçiş günlüğe düşüyor", function (d) { d.fonk("olayGeldi", "sakin", "yaklasti"); var l = d.kayit(); d.olsun(l.length === 1, "sakin halinde yaklasti geldi. Günlükte bir satır beklenir, " + l.length + " satır var."); d.olsun(/sakin/.test(l[0]) && /yaklasti/.test(l[0]), "Günlük satırında halin ve olayın adı geçmeli. Yazılan: \"" + l[0] + "\""); });
dene("Hal yine değişmiyor", function (d) { var y = d.fonk("olayGeldi", "kovaliyor", "vardi"); d.olsun(y === "kovaliyor", "Eski hal geri gelmeliydi, gelen: " + y); });
dene("Bilinen geçiş günlüğü doldurmuyor", function (d) { d.olsun(d.fonk("olayGeldi", "sakin", "gordu") === "tetikte", "Tablodaki geçiş çalışmıyor."); d.olsun(!d.kayit().length, "Tabloda olan geçiş de günlüğe yazıldı: \"" + d.kayit()[0] + "\""); });
```

## Kaç yer değişir?
Muhafıza `uyuyor` diye beşinci bir hal ekleyeceksin. `if` zincirinde bu, bütün dalları gezip yeni satırlar sokuşturmak demekti.

Tablolu halde yeni bir hal eklemek kaç yeri değiştirir?

```secenek
- [x] Yalnızca tabloyu. :: Doğru. Yeni satır eklersin, oraya götürecek olayı da ilgili satıra yazarsın. `olayGeldi` hiç değişmez, çünkü kural değil yalnızca veri değişti.
- [ ] Tabloyu ve `olayGeldi` fonksiyonunu. :: `olayGeldi` hal adı bilmez, tabloya bakar. İçinde bir hal adı yazıyorsa bilgi iki yere bölünmüş demektir.
- [ ] Hiçbir yeri, kendiliğinden olur. :: Tabloda karşılığı olmayan olay hali değiştirmez. Yeni halin girişini ve çıkışını sen yazmalısın.
```

## Beşinci hal
bravo: Davranış eklendi, tek satır kod değişmedi. Yeni bir muhafız türü de böyle doğar: yeni tablo, aynı kod.

Sözü tut: yalnızca tabloya dokun.

```gorev
`uyuyor` halini ekle. `sakin` halinde `gece` olunca uyur. Uyurken `gurultu` gelirse `tetikte` olur, `sabah` olunca `sakin` haline döner. `olayGeldi` fonksiyonuna dokunma.
```

```baslangic
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function main(c)
{
    var hal = "sakin",
        gelen = ["gece", "gurultu", "kayboldu", "gece", "sabah"];

    for (var i = 0; i < gelen.length; i++)
    {
        hal = olayGeldi(hal, gelen[i]);
        c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);
    }
}
```

```adimlar
1. `sakin` satırının içine virgül koyup `gece: "uyuyor"` ekle.
2. Tablonun sonuna yeni satır aç: `uyuyor: { gurultu: "tetikte", sabah: "sakin" }`. Bir üstteki satırın sonuna virgül koymayı unutma.
3. **Çalıştır**'a bas, hiçbir **AYRINTI** satırı çıkmamalı.
```

```cozum
var GECIS = {
    sakin:     { gordu: "tetikte", gece: "uyuyor" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" },
    uyuyor:    { gurultu: "tetikte", sabah: "sakin" }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function main(c)
{
    var hal = "sakin",
        gelen = ["gece", "gurultu", "kayboldu", "gece", "sabah"];

    for (var i = 0; i < gelen.length; i++)
    {
        hal = olayGeldi(hal, gelen[i]);
        c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);
    }
}
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" },
    uyuyor:    { gurultu: "tetikte", sabah: "sakin" }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function main(c) { c.send(olayGeldi("sakin", "gece")); }
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

function olayGeldi(hal, olay)
{
    if (hal === "sakin" && olay === "gece") return "uyuyor";
    if (hal === "uyuyor" && olay === "gurultu") return "tetikte";
    if (hal === "uyuyor" && olay === "sabah") return "sakin";

    return GECIS[hal][olay] || hal;
}

function main(c) { c.send(olayGeldi("sakin", "gece")); }
```

```ipucu
Bir hal eklerken iki şey yazılır: oraya **götüren** olay (başka bir satırda) ve oradan **çıkaran** olaylar (kendi satırında).
```

```ipucu
`sakin: { gordu: "tetikte", gece: "uyuyor" },`
```

```denetim
dene("Gece olunca uyuyor", function (d) { var y = d.fonk("olayGeldi", "sakin", "gece"); d.olsun(y === "uyuyor", "sakin halinde gece olunca uyuyor beklenir, gelen: " + y + ". Yeni hale götüren olay sakin satırına yazılmalı."); });
dene("Gürültüde kalkıyor, sabah sakinleşiyor", function (d) { var a = d.fonk("olayGeldi", "uyuyor", "gurultu"), b = d.fonk("olayGeldi", "uyuyor", "sabah"); d.olsun(a === "tetikte" && b === "sakin", "uyuyor halinde gurultu tetikte, sabah sakin vermeli. Gelen: " + a + " ve " + b); });
dene("Yalnız tablo değişmiş", function (d, kod) { var t = d.al("GECIS"); d.olsun(t.uyuyor, "GECIS tablosunda uyuyor satırı yok."); d.olsun(!/["']uyuyor["']/.test(String(kod.temiz).replace(/var GECIS = \{[\s\S]*?\};/, "")), "uyuyor yazısı tablonun dışında da geçiyor. Hal bilgisi yalnız tabloda dursun."); });
```

## Giriş işleri de tabloda
ortam: {"dunya": "nobet", "taze": true, "defterGoster": true, "varliklar": [["villager_golem", 0.5, 6.5, {"yaw": 180}]], "kontrol": [["fonk", "gordu", "Gördü"], ["fonk", "yaklasti", "Yaklaştı"], ["fonk", "kayboldu", "Kayboldu"], ["fonk", "vardi", "Vardı"]]}
bravo: Muhafız canlandı. Hangi olay gelirse gelsin adı, sesi ve hali birlikte değişiyor.

Önceki dersteki `gec` fonksiyonunun yerini burada `olayOldu` alıyor. Farkı şu: ona yeni hali söylemezsin, **olanı** söylersin. Nereye gidileceğine tablo karar verir.

`GIRIS` tablosu hazır: her hal girerken muhafızın adını değiştiriyor. Bazıları ses de çıkarıyor. Olaylar şimdilik ekranın altındaki düğmelerden geliyor.

Bir tuzak var: tablo aynı hali geri verirse (beklenmeyen olay) giriş işi **yeniden çalışmamalı**. Yoksa muhafız her saçma olayda bir daha bağırır.

```gorev
`olayOldu(c, g, olay)` fonksiyonunu yaz: eski hali oku, tablodan yeni hali al, aynıysa çık. Değiştiyse sunucu defterine `muhafiz` adıyla yaz, sohbete eski hali, olayı ve yeni hali yaz, giriş işini çalıştır.
```

```baslangic
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{

}

function gordu(c) { olayOldu(c, muhafiz(c), "gordu"); }
function yaklasti(c) { olayOldu(c, muhafiz(c), "yaklasti"); }
function kayboldu(c) { olayOldu(c, muhafiz(c), "kayboldu"); }
function vardi(c) { olayOldu(c, muhafiz(c), "vardi"); }

function main(c)
{
    GIRIS[halOku(c)](c, muhafiz(c));
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}
```

```adimlar
1. İlk iki kutu: `var eski = halOku(c), yeni = olayGeldi(eski, olay);`
2. Değişmediyse çık: `if (yeni === eski) return;`
3. Deftere yaz: `c.getServer().getStates().setString("muhafiz", yeni);`
4. Sohbete yaz: `c.send(eski + " halinde " + olay + ": " + yeni);`
5. Giriş işi: `if (GIRIS[yeni]) GIRIS[yeni](c, g);`
6. **Çalıştır**'a bas. Sonra **Gördü**, **Yaklaştı**, **Kayboldu**, **Vardı** düğmelerine sırayla bas, muhafızın adını izle. Sırayı bozup **Vardı** ile de başla.
```

```cozum
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

function gordu(c) { olayOldu(c, muhafiz(c), "gordu"); }
function yaklasti(c) { olayOldu(c, muhafiz(c), "yaklasti"); }
function kayboldu(c) { olayOldu(c, muhafiz(c), "kayboldu"); }
function vardi(c) { olayOldu(c, muhafiz(c), "vardi"); }

function main(c)
{
    GIRIS[halOku(c)](c, muhafiz(c));
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{
    var yeni = olayGeldi(halOku(c), olay);

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7Hal: " + yeni);
    GIRIS[yeni](c, g);
}

function gordu(c) { olayOldu(c, muhafiz(c), "gordu"); }
function yaklasti(c) { olayOldu(c, muhafiz(c), "yaklasti"); }
function kayboldu(c) { olayOldu(c, muhafiz(c), "kayboldu"); }
function vardi(c) { olayOldu(c, muhafiz(c), "vardi"); }

function main(c)
{
    GIRIS[halOku(c)](c, muhafiz(c));
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}
```

```yanlis
var GECIS = {
    sakin:     { gordu: "tetikte" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay);

    if (yeni === eski) return;

    g.getStates().setString("muhafiz", yeni);
    c.send(eski + " halinde " + olay + ": " + yeni);
    GIRIS[yeni](c, g);
}

function gordu(c) { olayOldu(c, muhafiz(c), "gordu"); }
function yaklasti(c) { olayOldu(c, muhafiz(c), "yaklasti"); }
function kayboldu(c) { olayOldu(c, muhafiz(c), "kayboldu"); }
function vardi(c) { olayOldu(c, muhafiz(c), "vardi"); }

function main(c)
{
    GIRIS[halOku(c)](c, muhafiz(c));
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}
```

```ipucu
Sıra 085. dersteki gibi: önce eski hali oku, sonra değiştir, en son giriş işini çalıştır.
```

```ipucu
Golemin kendi defteri yoktur: `g.getStates()` sıradan yaratıkta boş (`null`) gelir. Defter yalnızca oyuncuda, NPC'de ve sunucuda vardır. Bu yüzden hal sunucu defterine yazılıyor.
```

```denetim
var ORTAM = { varliklar: [["villager_golem", 0.5, 12.5]] };
dene("Olay hali ve adı değiştiriyor", function (d) { d.calistir(); d.calistir("gordu"); d.olsun(d.durum("muhafiz") === "tetikte", "gordu olayından sonra sunucu defterindeki muhafiz tetikte olmalı, şu an " + d.durum("muhafiz") + "."); var g = d.ortam.varliklar[0]; d.olsun(/kim var/.test(g.getName()), "tetikte halinin giriş işi çalışmadı: muhafızın adı \"" + duz(g.getName()) + "\" kaldı."); d.olsun(d.gordu(/tetikte/), "Geçiş sohbete yazılmadı."); }, ORTAM);
dene("Bütün tur tamamlanıyor", function (d) { d.calistir(); ["gordu", "yaklasti", "kayboldu"].forEach(function (o) { d.calistir(o); }); d.olsun(d.durum("muhafiz") === "donuyor", "gordu, yaklasti, kayboldu sırasından sonra donuyor beklenir, şu an " + d.durum("muhafiz") + "."); d.calistir("vardi"); d.olsun(d.durum("muhafiz") === "sakin", "vardi olayından sonra sakin beklenir, şu an " + d.durum("muhafiz") + "."); }, ORTAM);
dene("Beklenmeyen olayda giriş işi tekrarlanmıyor", function (d) { d.calistir(); d.calistir("gordu"); var n = d.ses().length; d.calistir("vardi"); d.calistir("gordu"); d.olsun(d.ses().length === n, "tetikte halindeyken gelen beklenmeyen olaylarda ses yeniden çaldı. Hal değişmediyse giriş işi çalışmamalı."); }, ORTAM);
```

## Muhafızı yürüt
ortam: {"dunya": "nobet", "taze": true, "defterGoster": true, "varliklar": [["villager_golem", 0.5, 12.5, {"yaw": 180}]], "kontrol": [["git", 0.5, 6.5, "Yaklaş"], ["git", 0.5, 9.5, "Dibine gir"], ["geri", 0.5, -10.5, "Kaç"]]}
bravo: Muhafız seni görüyor, kovalıyor, kaybedince nöbet yerine dönüyor. Kodun içinde tek bir "sakinse, tetikteyse" sorusu yok.

Şimdi olayları düğme değil, oyunun kendisi üretecek. Üç parça birlikte döner:

- `gozle(g, p, hal)` hazır. Bir şey değiştiyse olayın adını verir, değişmediyse `null`. Her tick "gördüm, gördüm, gördüm" demez.
- `olayOldu` tabloyu işletir. Bunu önceki adımda yazdın.
- `ADIM` tablosu her halde **her turda** ne yapılacağını tutar: kovalarken yürü, dönerken nöbet yerine git. `sakin` satırı yok, sakinken yapılacak iş de yok.

`gozle` içindeki iki sınıra dikkat et: 8 bloktan yakına girince görür, 10 bloktan uzağa çıkınca kaybeder. Tek sınır olsaydı tam çizgide duran oyuncu saniyede yirmi kez görünür kaybolurdu. İki sınır arasındaki bu boşluğa **ölü bölge** denir.

Tabloda kendine dönen bir satır da var: `kovaliyor` halinde `yaklasti: "kovaliyor"`. Bu, "biliyorum, bir şey değişmesin" demektir. Boş bıraktığın geçiş günlüğe düşer, bilerek önemsemediğin geçişi böyle yazarsın.

```gorev
`don(c, g, p)` döngüsünü yaz: olay var mı diye bak, varsa `olayOldu` çağır; o anki halin `ADIM` işi varsa çalıştır; kendini 2 tick sonraya kur (zamanlanmış işin içinde süre `1` yazılır).
```

```baslangic
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); }
};

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function don(c, g, p)
{

}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if (hal === "donuyor" && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```adimlar
1. `don` içinde olayı sor: `var olay = gozle(g, p, halOku(c));`
2. Varsa işlet: `if (olay) olayOldu(c, g, olay);`
3. Hali **yeniden** oku, çünkü az önce değişmiş olabilir: `var is = ADIM[halOku(c)];`
4. `if (is) is(g, p);`
5. Döngüyü kur: `c.scheduleScript(1, function (c2) { don(c2, g, p); });`
6. **Çalıştır**'a bas. **Yaklaş**, sonra **Dibine gir**, sonra **Kaç**. Ekrana tıklayıp W A S D ile kendin de koşabilirsin.
```

```cozum
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); }
};

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function don(c, g, p)
{
    var olay = gozle(g, p, halOku(c));

    if (olay) olayOldu(c, g, olay);

    var is = ADIM[halOku(c)];

    if (is) is(g, p);

    c.scheduleScript(1, function (c2) { don(c2, g, p); });
}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if (hal === "donuyor" && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```yanlis
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); }
};

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function don(c, g, p)
{
    var hal = halOku(c),
        olay = gozle(g, p, hal);

    olayOldu(c, g, olay);
    if (ADIM[hal]) ADIM[hal](g, p);
    c.scheduleScript(1, function (c2) { don(c2, g, p); });
}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if (hal === "donuyor" && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```yanlis
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); }
};

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor" },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor" },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor" }
};

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }
};

function don(c, g, p)
{
    var olay = gozle(g, p, halOku(c));

    if (olay) olayOldu(c, g, olay);
    if (ADIM[halOku(c)]) ADIM[halOku(c)](g, p);
}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayGeldi(hal, olay)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (yeni) return yeni;

    mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

    return hal;
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if (hal === "donuyor" && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```ipucu
`gozle` çoğu zaman `null` verir. Onu olduğu gibi `olayOldu` fonksiyonuna yollarsan günlük saniyede on satır "null beklenmiyor" yazısıyla dolar.
```

```ipucu
`ADIM[halOku(c)]` bir fonksiyondur ya da yoktur. Önce kutuya al: `var is = ADIM[halOku(c)]; if (is) is(g, p);`
```

```denetim
var ORTAM = { varliklar: [["villager_golem", 0.5, 12.5]] };
dene("Görünce tetikte, dibine girince kovalıyor", function (d) { d.calistir(); d.bekle(10); d.olsun(d.durum("muhafiz") === null || d.durum("muhafiz") === "sakin", "Uzaktaki oyuncuya tepki verdi: " + d.durum("muhafiz")); d.isinla(0.5, 6.5); d.bekle(6); d.olsun(d.durum("muhafiz") === "tetikte", "6 blok ötedeki oyuncuyu görünce tetikte olmalı, şu an " + d.durum("muhafiz") + "."); d.isinla(0.5, 9.5); d.bekle(6); d.olsun(d.durum("muhafiz") === "kovaliyor", "3 blok ötedeki oyuncuyu kovalamalı, şu an " + d.durum("muhafiz") + "."); }, ORTAM);
dene("Kovalarken yürüyor, kaybedince evine dönüyor", function (d) { d.calistir(); d.isinla(0.5, 9.5); d.isinla(0.5, 4.5); d.bekle(90); var g = d.ortam.varliklar[0]._; d.olsun(g.z < 8, "Muhafız kovalıyor ama yerinden yeterince ayrılmadı (z " + g.z.toFixed(1) + ")."); d.isinla(0.5, -18); d.bekle(6); d.olsun(d.durum("muhafiz") === "donuyor", "Oyuncu gözden kaybolunca donuyor beklenir, şu an " + d.durum("muhafiz") + "."); d.bekle(160); d.olsun(d.durum("muhafiz") === "sakin" && Math.abs(g.z - 12.5) < 0.5, "Muhafız nöbet yerine dönüp sakinleşmeliydi. Hal " + d.durum("muhafiz") + ", z " + g.z.toFixed(1) + "."); }, ORTAM);
dene("Boş turlar günlüğü doldurmuyor", function (d) { d.calistir(); d.bekle(60); d.olsun(d.kayit().length === 0, "Hiçbir şey olmadığı halde günlüğe " + d.kayit().length + " satır yazıldı. Olay yoksa olayOldu çağrılmamalı."); }, ORTAM);
```

## Zor hali: koşullu geçiş
ortam: {"dunya": "nobet", "taze": true, "defterGoster": true, "varliklar": [["villager_golem", 0.5, 12.5, {"yaw": 180}]], "kontrol": [["fonk", "vur", "Muhafıza vur"], ["git", 0.5, 6.5, "Yaklaş"], ["git", 0.5, 9.5, "Dibine gir"], ["geri", 0.5, -10.5, "Kaç"]]}
bravo: Aynı olay artık duruma göre iki ayrı yere götürüyor ve bu karar da tabloda yazıyor.

Muhafız vurulunca ne yapsın? Canı yerindeyse kovalasın, **canı azsa kaçsın**. Olay aynı, sonuç farklı. Bunun için tablonun hücresine yazı yerine bir **liste** koyuyorsun:

```javascript
vuruldu: [{ kosul: canAz, hal: "kaciyor" }, { hal: "kovaliyor" }]
```

Liste yukarıdan aşağı okunur, koşulu tutan ilk satır kazanır. Koşulu olmayan satır "yoksa şu" demektir, en sona yazılır.

```gorev
`olayGeldi(hal, olay, g)` iki hücre türünü de anlasın: yazıysa onu versin, listeyse koşulu tutan (ya da koşulu olmayan) ilk satırın `hal` değerini versin. Günlükte `beklenmiyor` görürsen hata sanma: tabloda o hücre yoktur, hal aynı kalır.
```

```baslangic
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); },
    kaciyor:   function (g, p) { yuru(g, NOBET, 0.4, 0); }
};

function canAz(g)
{
    return g.getHp() <= 30;
}

var VURULUNCA = [{ kosul: canAz, hal: "kaciyor" }, { hal: "kovaliyor" }];

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin", vuruldu: VURULUNCA },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    kaciyor:   { vardi: "sakin", gordu: "kaciyor", yaklasti: "kaciyor", kayboldu: "kaciyor" }
};

function olayGeldi(hal, olay, g)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (!yeni)
    {
        mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

        return hal;
    }

    return yeni;
}

function vur(c)
{
    var g = muhafiz(c);

    g.damage(25);
    olayOldu(c, g, "vuruldu");
}

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); },
    kaciyor:   function (c, g) { g.setName("§dMuhafız: yeter!"); }
};

function don(c, g, p)
{
    var olay = gozle(g, p, halOku(c));

    if (olay) olayOldu(c, g, olay);

    var is = ADIM[halOku(c)];

    if (is) is(g, p);

    c.scheduleScript(1, function (c2) { don(c2, g, p); });
}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay, g);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if ((hal === "donuyor" || hal === "kaciyor") && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```adimlar
1. Son satırdaki `return yeni;` yerine önce yazıyı ayır: `if (typeof yeni === "string") return yeni;`
2. Listeyi gez: `for (var i = 0; i < yeni.length; i++)`
3. İçinde: `if (!yeni[i].kosul || yeni[i].kosul(g)) return yeni[i].hal;`
4. Döngünün altına `return hal;` yaz: hiçbir koşul tutmazsa olduğun yerde kal.
5. **Çalıştır**'a bas. Önce **Dibine gir**, sonra **Kaç**. Muhafız peşindeyken **Muhafıza vur** düğmesine üç kez bas. Üçüncüde canı 25'e iner ve nöbet yerine kaçar.
```

```cozum
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); },
    kaciyor:   function (g, p) { yuru(g, NOBET, 0.4, 0); }
};

function canAz(g)
{
    return g.getHp() <= 30;
}

var VURULUNCA = [{ kosul: canAz, hal: "kaciyor" }, { hal: "kovaliyor" }];

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin", vuruldu: VURULUNCA },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    kaciyor:   { vardi: "sakin", gordu: "kaciyor", yaklasti: "kaciyor", kayboldu: "kaciyor" }
};

function olayGeldi(hal, olay, g)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (!yeni)
    {
        mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

        return hal;
    }

    if (typeof yeni === "string") return yeni;

    for (var i = 0; i < yeni.length; i++)
    {
        if (!yeni[i].kosul || yeni[i].kosul(g)) return yeni[i].hal;
    }

    return hal;
}

function vur(c)
{
    var g = muhafiz(c);

    g.damage(25);
    olayOldu(c, g, "vuruldu");
}

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); },
    kaciyor:   function (c, g) { g.setName("§dMuhafız: yeter!"); }
};

function don(c, g, p)
{
    var olay = gozle(g, p, halOku(c));

    if (olay) olayOldu(c, g, olay);

    var is = ADIM[halOku(c)];

    if (is) is(g, p);

    c.scheduleScript(1, function (c2) { don(c2, g, p); });
}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay, g);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if ((hal === "donuyor" || hal === "kaciyor") && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```yanlis
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); },
    kaciyor:   function (g, p) { yuru(g, NOBET, 0.4, 0); }
};

function canAz(g)
{
    return g.getHp() <= 30;
}

var VURULUNCA = [{ kosul: canAz, hal: "kaciyor" }, { hal: "kovaliyor" }];

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin", vuruldu: VURULUNCA },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    kaciyor:   { vardi: "sakin", gordu: "kaciyor", yaklasti: "kaciyor", kayboldu: "kaciyor" }
};

function olayGeldi(hal, olay, g)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (!yeni)
    {
        mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

        return hal;
    }

    if (typeof yeni === "string") return yeni;

    for (var i = 0; i < yeni.length; i++)
    {
        if (yeni[i].kosul) return yeni[i].hal;
    }

    return hal;
}

function vur(c)
{
    var g = muhafiz(c);

    g.damage(25);
    olayOldu(c, g, "vuruldu");
}

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); },
    kaciyor:   function (c, g) { g.setName("§dMuhafız: yeter!"); }
};

function don(c, g, p)
{
    var olay = gozle(g, p, halOku(c));

    if (olay) olayOldu(c, g, olay);

    var is = ADIM[halOku(c)];

    if (is) is(g, p);

    c.scheduleScript(1, function (c2) { don(c2, g, p); });
}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay, g);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if ((hal === "donuyor" || hal === "kaciyor") && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```yanlis
var NOBET = { x: 0.5, z: 12.5 },
    bolge = "uzak";

var ADIM = {
    tetikte:   function (g, p) { bak(g, p.getPosition()); },
    kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); },
    donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); },
    kaciyor:   function (g, p) { yuru(g, NOBET, 0.4, 0); }
};

function canAz(g)
{
    return g.getHp() <= 30;
}

var VURULUNCA = [{ kosul: canAz, hal: "kaciyor" }, { hal: "kovaliyor" }];

var GECIS = {
    sakin:     { gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin", vuruldu: VURULUNCA },
    kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor", vuruldu: VURULUNCA },
    kaciyor:   { vardi: "sakin", gordu: "kaciyor", yaklasti: "kaciyor", kayboldu: "kaciyor" }
};

function olayGeldi(hal, olay, g)
{
    var yeni = GECIS[hal] && GECIS[hal][olay];

    if (!yeni)
    {
        mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");

        return hal;
    }

    if (typeof yeni === "string") return yeni;

    for (var i = 0; i < yeni.length; i++)
    {
        if (yeni[i].kosul(g)) return yeni[i].hal;
    }

    return hal;
}

function vur(c)
{
    var g = muhafiz(c);

    g.damage(25);
    olayOldu(c, g, "vuruldu");
}

var GIRIS = {
    sakin:     function (c, g) { g.setName("§7Muhafız"); },
    tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); },
    kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); },
    donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); },
    kaciyor:   function (c, g) { g.setName("§dMuhafız: yeter!"); }
};

function don(c, g, p)
{
    var olay = gozle(g, p, halOku(c));

    if (olay) olayOldu(c, g, olay);

    var is = ADIM[halOku(c)];

    if (is) is(g, p);

    c.scheduleScript(1, function (c2) { don(c2, g, p); });
}

function main(c)
{
    var g = muhafiz(c);

    GIRIS[halOku(c)](c, g);
    don(c, g, c.getSubject());
}

function olayOldu(c, g, olay)
{
    var eski = halOku(c),
        yeni = olayGeldi(eski, olay, g);

    if (yeni === eski) return;

    c.getServer().getStates().setString("muhafiz", yeni);
    c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);

    if (GIRIS[yeni]) GIRIS[yeni](c, g);
}

// ---- Hazır parçalar ----

function halOku(c)
{
    return c.getServer().getStates().getString("muhafiz") || "sakin";
}

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

function ses(c, g, ad, perde)
{
    var k = g.getPosition();

    c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);
}

function uzaklik(a, b)
{
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));
}

/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */
function gozle(g, p, hal)
{
    var u = uzaklik(g.getPosition(), p.getPosition()),
        eski = bolge;

    if ((hal === "donuyor" || hal === "kaciyor") && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";

    if (u < 4) bolge = "dip";
    else if (u < 8) bolge = "yakin";
    else if (u > 10) bolge = "uzak";

    if (bolge === eski) return null;
    if (bolge === "uzak") return "kayboldu";
    if (bolge === "dip") return "yaklasti";

    return eski === "uzak" ? "gordu" : null;
}

/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */
function yuru(g, hedef, hiz, dur)
{
    var k = g.getPosition(),
        u = uzaklik(k, hedef),
        adim = Math.min(hiz, u - dur);

    if (adim <= 0) return;

    g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);
    bak(g, hedef);
}

function bak(g, hedef)
{
    var k = g.getPosition(),
        yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;

    g.setRotations(0, yon, yon);
}
```

```ipucu
Hücrenin yazı mı liste mi olduğunu `typeof` söyler: `typeof yeni === "string"`
```

```ipucu
Koşulun kendisi bir fonksiyondur, parantezle çağırmazsan hep doğru sayılır: `yeni[i].kosul(g)`
```

```denetim
var ORTAM = { varliklar: [["villager_golem", 0.5, 12.5]] };
dene("Canı yerindeyken vurulunca kovalıyor", function (d) { var g = d.ortam.varliklar[0], y = d.fonk("olayGeldi", "sakin", "vuruldu", g); d.olsun(y === "kovaliyor", "Canı " + g.getHp() + " olan muhafız vurulunca kovaliyor beklenir, gelen: " + (typeof y === "string" ? y : "liste ya da boş değer")); }, ORTAM);
dene("Canı azken kaçıyor", function (d) { var g = d.ortam.varliklar[0]; g._.can = 20; var y = d.fonk("olayGeldi", "kovaliyor", "vuruldu", g); d.olsun(y === "kaciyor", "Canı 20 olan muhafız vurulunca kaciyor beklenir, gelen: " + (typeof y === "string" ? y : "liste ya da boş değer")); }, ORTAM);
dene("Düz geçişler eskisi gibi", function (d) { var g = d.ortam.varliklar[0], y = d.fonk("olayGeldi", "tetikte", "kayboldu", g), z = d.fonk("olayGeldi", "kaciyor", "vuruldu", g); d.olsun(y === "sakin", "Yazı olan hücre bozuldu: tetikte halinde kayboldu sakin vermeli, gelen: " + y); d.olsun(z === "kaciyor" && d.kayit().length === 1, "Tabloda olmayan olay hali değiştirmemeli ve günlüğe düşmeli."); }, ORTAM);
dene("Üç vuruştan sonra nöbet yerine kaçıyor", function (d) { d.calistir(); d.calistir("vur"); d.calistir("vur"); d.olsun(d.durum("muhafiz") === "kovaliyor", "İki vuruştan sonra kovaliyor beklenir, şu an " + d.durum("muhafiz") + "."); d.calistir("vur"); d.olsun(d.durum("muhafiz") === "kaciyor", "Üçüncü vuruşta canı 25'e indi, kaciyor beklenir, şu an " + d.durum("muhafiz") + "."); }, ORTAM);
```

## Son

- Hal ve olay birlikte sorulur: `GECIS[hal][olay]`. Kural kodda değil tabloda yazar.
- Tabloda olmayan geçişi sessizce geçme, günlüğe yaz.
- Olay yalnızca bir şey **değişince** üretilir. Sınıra ölü bölge koymazsan hal titrer.
- Koşullu geçiş de veridir: hücreye liste koy, koşulu tutan ilk satır kazansın.
- Kendi oyununda bu muhafız bir NPC olur. Yürümeyi Mappet yapar, tablo aynı kalır.

Bu makinenin zayıf bir yeri var. Muhafız `donuyor` haline geçti ve önüne duvar örüldü: `vardi` hiç gelmez, sonsuza kadar döner. Sıradaki derste her hale bir son kullanma tarihi koyacaksın.
