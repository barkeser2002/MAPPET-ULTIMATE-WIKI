# Durum ve geçiş
slug: durum-ve-gecis
seviye: zor
bolum: Durum makinesi
sure: 12
simge: lever
ozet: Üç bayrak birbirine karışır. Tek bir "şu an hangi haldeyim" bilgisi karışmaz.
hedef: Kale kapısını dört halli bir makineye çevireceksin. Düğmeye hangi anda basılırsa basılsın kapı bozulmayacak.

Trafik ışığını düşün. Aynı anda hem kırmızı hem yeşil yanmaz. Çünkü ışığın içinde üç ayrı düğme yoktur, tek bir bilgi vardır: **şu an hangi renkteyim**.

Kodda çoğu kişi bunun tersini yapar. "Açık mı?", "Açılıyor mu?", "Kapanıyor mu?" diye ayrı ayrı kutular açar. Bu derste önce o kutuların nasıl karıştığını göreceksin, sonra hepsini tek kutuya indireceksin.

## Bozuk kapıyı yakala
ortam: {"dunya": "kale", "taze": true, "kontrol": [["fonk", "main", "Kapı düğmesine bas"]]}
bravo: Yakaladın. Bir kapı aynı anda hem açılıyor hem kapanıyor olamaz, ama üç ayrı kutu buna izin veriyor.

Bu kapının üç **bayrağı** var. Bayrak, yalnızca `true` ya da `false` tutan kutudur. Düğmeye bir kez basınca her şey yolunda gider. Kapı açılırken ikinci kez basınca kapı önce ardına kadar açılır, sonra çat diye kapanır.

Hatayı tahmin etme, göster. Üç kutuyu her basışta yazdırırsan sorun kendini ele verir.

```gorev
`yazdir` fonksiyonunu doldur. Sohbete tek satır yazsın: `açık: false, açılıyor: true, kapanıyor: false`. Sonra çalıştır ve kapı açılırken **Kapı düğmesine bas** düğmesine bir kez daha bas.
```

```baslangic
var acik = false,
    aciliyor = false,
    kapaniyor = false;

function yazdir(c)
{

}

function main(c)
{
    if (acik || aciliyor)
    {
        kapaniyor = true;
        ciz(c, 1);
        c.scheduleScript(20, function (c2) { kapaniyor = false; acik = false; ciz(c2, 0); });
    }
    else
    {
        aciliyor = true;
        ciz(c, 1);
        c.scheduleScript(20, function (c2) { aciliyor = false; acik = true; ciz(c2, 3); });
    }

    yazdir(c);
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}
```

```adimlar
1. `yazdir` fonksiyonunun içine tek satır yaz: `c.send("açık: " + acik + ", açılıyor: " + aciliyor + ", kapanıyor: " + kapaniyor);`
2. **Çalıştır**'a bas. Kapı açılmaya başlar.
3. Bir saniye dolmadan **Kapı düğmesine bas**.
4. Sohbetteki ikinci satırı oku: açılıyor da kapanıyor da `true`.
```

```cozum
var acik = false,
    aciliyor = false,
    kapaniyor = false;

function yazdir(c)
{
    c.send("açık: " + acik + ", açılıyor: " + aciliyor + ", kapanıyor: " + kapaniyor);
}

function main(c)
{
    if (acik || aciliyor)
    {
        kapaniyor = true;
        ciz(c, 1);
        c.scheduleScript(20, function (c2) { kapaniyor = false; acik = false; ciz(c2, 0); });
    }
    else
    {
        aciliyor = true;
        ciz(c, 1);
        c.scheduleScript(20, function (c2) { aciliyor = false; acik = true; ciz(c2, 3); });
    }

    yazdir(c);
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}
```

```yanlis
var acik = false, aciliyor = false, kapaniyor = false;
function ciz(c, sira) { }
function yazdir(c)
{
    c.send("açık: " + acik);
}
function main(c)
{
    if (acik || aciliyor) { kapaniyor = true; }
    else { aciliyor = true; }
    yazdir(c);
}
```

```yanlis
var acik = false, aciliyor = false, kapaniyor = false;
function ciz(c, sira) { }
function yazdir(c)
{
    c.send("açık: acik, açılıyor: aciliyor, kapanıyor: kapaniyor");
}
function main(c)
{
    if (acik || aciliyor) { kapaniyor = true; }
    else { aciliyor = true; }
    yazdir(c);
}
```

```ipucu
Yazı tırnak içinde, kutunun adı tırnak dışında durur: `"açık: " + acik`
```

```ipucu
`c.send("açık: " + acik + ", açılıyor: " + aciliyor + ", kapanıyor: " + kapaniyor);`
```

```denetim
dene("İlk basışta üç bilgi de yazıyor", function (d) { d.calistir(); var m = sade(d.sonMesaj()); d.olsun(m, "Düğmeye basıldı ama sohbete hiçbir şey yazılmadı."); d.olsun(/acik: false/.test(m) && /aciliyor: true/.test(m) && /kapaniyor: false/.test(m), "Beklenen satır: \"açık: false, açılıyor: true, kapanıyor: false\". Yazılan: \"" + d.sonMesaj() + "\""); });
dene("Hızlı ikinci basış hatayı gösteriyor", function (d) { d.calistir(); d.bekle(5); d.calistir(); var m = sade(d.sonMesaj()); d.olsun(/aciliyor: true/.test(m) && /kapaniyor: true/.test(m), "Kapı açılırken ikinci kez basıldı. Satırda açılıyor da kapanıyor da true görünmeli. Yazılan: \"" + d.sonMesaj() + "\""); });
```

## Kaç hal var?
Üç bayrak yetmedi, birisi `kilitli` diye dördüncüyü ekledi. Her bayrak iki değer alır: evet ya da hayır.

Dört evet/hayır bilgisi yan yana gelince kapı kaç değişik hale girebilir?

```secenek
- [ ] Dört: her bayrak bir hal. :: Bayraklar birbirinden habersizdir. İkisi, üçü, hatta dördü aynı anda `true` olabilir.
- [ ] Sekiz: her bayrağın iki değeri var, 4 × 2. :: Toplama değil, çarpma olur. Her yeni bayrak hal sayısını ikiye katlar.
- [x] On altı: 2 × 2 × 2 × 2. :: Doğru. Bunların yalnızca dördü beşi anlamlıdır. Kalanı "hem açık hem kapanıyor hem kilitli" gibi saçma hallerdir ve kod her birinde ne yapacağını bilmek zorundadır.
```

## Dört kutu çiz
bravo: Kapının bütün hayatı dört kutuya sığdı. Kod yazmadan önce bu kâğıdı çizmek işin yarısıdır.

Bir kâğıda dört kutu çiz ve içlerine yaz: `kapali`, `aciliyor`, `acik`, `kapaniyor`. Kapı her an bu kutulardan **yalnızca birinin** içindedir. Kutuya **durum** (hal), kutudan kutuya atlamaya **geçiş** denir.

```gorev
Her cümleyi, kapının o anda içinde olduğu kutuya taşı.
```

```tasi
- Düğmeye basılırsa açılmaya başlar => kapali :: Düğmenin iş yaptığı tek hal budur.
- Bir saniye sonra kendiliğinden ardına kadar açılır => aciliyor :: Süresi dolunca `acik` haline geçer.
- Altından yürünüp geçilir => acik :: Üç sıra çubuk da kalkmıştır.
- Üç saniye sonra kendiliğinden inmeye başlar => acik :: Bekleme bu halin içindedir. Süresi dolunca `kapaniyor` haline geçer.
- Bir saniye sonra yere oturur => kapaniyor :: Süresi dolunca başa, `kapali` haline döner.
```

## Tek kutu, tek kapı
ortam: {"dunya": "kale", "taze": true, "defterGoster": true, "kontrol": [["fonk", "main", "Kapı düğmesine bas"]]}
bravo: Artık kapının tek bir hali var ve onu değiştiren tek bir yer var. Sohbet de her adımı yazıyor.

Üç bayrağın yerine tek yazı koyuyorsun: `kapi`. Onu sunucunun defterinde tutuyorsun, çünkü kapı kimsenin değil, herkesindir.

Kural şu: **durumu yalnızca `gec` değiştirir.** Başka hiçbir satır deftere `kapi` yazmaz. Böylece kapı garip bir hale girerse bakacağın tek yer olur. Ayrıca her değişim kendini yazdırır, hatayı aramazsın, okursun.

```gorev
`gec(c, yeni)` fonksiyonunu doldur: yeni hali sunucu defterine `kapi` adıyla yaz, sohbete `Kapı: aciliyor` gibi bir satır düş, kapıyı `ciz(c, SIRA[yeni])` ile çiz.
```

```baslangic
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kapali";
}

function gec(c, yeni)
{

}

function main(c)
{
    if (hal(c) === "kapali") gec(c, "aciliyor");
    else if (hal(c) === "aciliyor") gec(c, "acik");
    else if (hal(c) === "acik") gec(c, "kapaniyor");
    else gec(c, "kapali");
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}
```

```adimlar
1. `gec` fonksiyonunun içine üç satır yaz.
2. Birincisi defter: `c.getServer().getStates().setString("kapi", yeni);`
3. İkincisi haber: `c.send("§7Kapı: " + yeni);`
4. Üçüncüsü görüntü: `ciz(c, SIRA[yeni]);`
5. **Çalıştır**'a, sonra üç kez **Kapı düğmesine bas**'a bas. Defterde `kapi` satırının değiştiğini izle.
```

```cozum
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kapali";
}

function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
}

function main(c)
{
    if (hal(c) === "kapali") gec(c, "aciliyor");
    else if (hal(c) === "aciliyor") gec(c, "acik");
    else if (hal(c) === "acik") gec(c, "kapaniyor");
    else gec(c, "kapali");
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}
```

```yanlis
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
function ciz(c, sira) { }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
}
function main(c)
{
    c.getServer().getStates().setString("kapi", "aciliyor");
    gec(c, "aciliyor");
}
```

```yanlis
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
function ciz(c, sira) { }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    c.getSubject().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
}
function main(c)
{
    if (hal(c) === "kapali") gec(c, "aciliyor");
    else gec(c, "kapali");
}
```

```baska
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
function ciz(c, sira)
{
    for (var y = 0; y < 3; y++)
    {
        c.getWorld().fill(mappet.createBlockState(y < sira ? "minecraft:air" : "minecraft:iron_bars", 0), -1, 64 + y, 5, 1, 64 + y, 5);
    }
}
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    var eski = hal(c);

    c.getServer().getStates().setString("kapi", yeni);
    ciz(c, SIRA[yeni]);
    c.send("§7Kapı: " + eski + ", sonra " + yeni);
}
var SONRA = { kapali: "aciliyor", aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
function main(c)
{
    gec(c, SONRA[hal(c)]);
}
```

```ipucu
Kapı herkesin olduğu için oyuncunun değil sunucunun defteri: `c.getServer().getStates()`
```

```ipucu
Kaç sıra çubuğun kalkacağını `SIRA` tablosu biliyor. `SIRA["acik"]` 3 eder, yani `ciz(c, SIRA[yeni]);`
```

```denetim
dene("Dört basış dört hali geziyor", function (d) { var l = ["aciliyor", "acik", "kapaniyor", "kapali"]; l.forEach(function (h, i) { d.calistir(); var s = d.durum("kapi"); d.olsun(s === h, (i + 1) + ". basıştan sonra sunucu defterindeki kapi \"" + h + "\" olmalı, şu an " + (s === null ? "hiç yok" : "\"" + s + "\"") + "."); }); });
dene("Her geçiş sohbete düşüyor", function (d) { d.calistir(); d.olsun(d.gordu(/kapi.*aciliyor/), "Geçişten sonra sohbette \"Kapı: aciliyor\" gibi bir satır yok. Son satır: \"" + d.sonMesaj() + "\""); d.calistir(); d.olsun(d.gordu(/kapi.*\bacik/), "İkinci geçiş yazılmadı. Son satır: \"" + d.sonMesaj() + "\""); });
dene("Kapı hale göre çiziliyor", function (d) { d.calistir(); d.olsun(d.blok(0, 64, 5) === "air" && d.blok(0, 65, 5) === "iron_bars", "aciliyor halinde yalnız en alt sıra kalkmalı."); d.calistir(); d.olsun(d.blok(1, 66, 5) === "air", "acik halinde üç sıra da kalkmalı, üstte çubuk duruyor."); });
dene("Durumu yalnız gec değiştiriyor", function (d, kod) { d.olsun(kod.cagri("setString") === 1, "Kodda " + kod.cagri("setString") + " tane setString var. Deftere yazan tek satır gec içinde olmalı; ikinci bir yer olursa kapının hali iki yerden değişir."); });
```

## Girerken ve çıkarken
ortam: {"dunya": "kale", "taze": true, "defterGoster": true, "kontrol": [["fonk", "main", "Kapı düğmesine bas"]]}
bravo: Ses ve uyarı artık halin kendisine bağlı. Kapıyı kim, nereden açarsa açsın aynı şey olur.

Bir hale girerken yapılacak işe **giriş işi**, çıkarken yapılacak işe **çıkış işi** denir. Sınıfa girerken selam verirsin, çıkarken ışığı kapatırsın. Kimin çağırdığı önemli değildir, kapıdan geçiyor olman yeter.

Bu işleri iki tabloya koy: `GIRIS` ve `CIKIS`. `gec` sırayla üç şey yapar: eski halin çıkış işi, değişiklik, yeni halin giriş işi. Sıra önemlidir. Defteri önce değiştirirsen eski halin adını kaybedersin.

Her halin işi yoktur. `CIKIS.kapali` diye bir satır yok, onu çağırmaya kalkarsan script durur. Önce var mı diye bak.

```gorev
`gec` içine iki satır ekle: değişiklikten önce eski halin çıkış işini, değişiklikten sonra yeni halin giriş işini çalıştır. Tabloda olmayan iş sessizce atlansın.
```

```baslangic
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SONRAKI = { kapali: "aciliyor", aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };

var GIRIS = {
    aciliyor: function (c) { ses(c, "block.piston.extend", 0.7); },
    acik: function (c) { ses(c, "block.note.chime", 1.4); },
    kapali: function (c) { ses(c, "block.iron_door.close", 0.6); }
};

var CIKIS = {
    acik: function (c) { c.send("§eKapı iniyor, altından çekil!"); }
};

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kapali";
}

function gec(c, yeni)
{
    var eski = hal(c);

    c.getServer().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
}

function main(c)
{
    gec(c, SONRAKI[hal(c)]);
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}

function ses(c, ad, perde)
{
    c.getWorld().playSound("minecraft:" + ad, 0.5, 65, 5.5, 1, perde);
}
```

```adimlar
1. `var eski = hal(c);` satırının altına yaz: `if (CIKIS[eski]) CIKIS[eski](c);`
2. `ciz(...)` satırının altına yaz: `if (GIRIS[yeni]) GIRIS[yeni](c);`
3. **Çalıştır**'a bas, piston sesini duy. İki kez daha bas: üçüncü basışta uyarı gelir.
```

```cozum
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SONRAKI = { kapali: "aciliyor", aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };

var GIRIS = {
    aciliyor: function (c) { ses(c, "block.piston.extend", 0.7); },
    acik: function (c) { ses(c, "block.note.chime", 1.4); },
    kapali: function (c) { ses(c, "block.iron_door.close", 0.6); }
};

var CIKIS = {
    acik: function (c) { c.send("§eKapı iniyor, altından çekil!"); }
};

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kapali";
}

function gec(c, yeni)
{
    var eski = hal(c);

    if (CIKIS[eski]) CIKIS[eski](c);

    c.getServer().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);

    if (GIRIS[yeni]) GIRIS[yeni](c);
}

function main(c)
{
    gec(c, SONRAKI[hal(c)]);
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}

function ses(c, ad, perde)
{
    c.getWorld().playSound("minecraft:" + ad, 0.5, 65, 5.5, 1, perde);
}
```

```yanlis
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SONRAKI = { kapali: "aciliyor", aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
var GIRIS = {
    aciliyor: function (c) { ses(c, "block.piston.extend", 0.7); },
    acik: function (c) { ses(c, "block.note.chime", 1.4); },
    kapali: function (c) { ses(c, "block.iron_door.close", 0.6); }
};
var CIKIS = { acik: function (c) { c.send("§eKapı iniyor, altından çekil!"); } };
function ses(c, ad, perde) { c.getWorld().playSound("minecraft:" + ad, 0.5, 65, 5.5, 1, perde); }
function ciz(c, sira) { }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    var eski = hal(c);

    CIKIS[eski](c);
    c.getServer().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
    GIRIS[yeni](c);
}
function main(c) { gec(c, SONRAKI[hal(c)]); }
```

```yanlis
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SONRAKI = { kapali: "aciliyor", aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
var GIRIS = {
    aciliyor: function (c) { ses(c, "block.piston.extend", 0.7); },
    acik: function (c) { ses(c, "block.note.chime", 1.4); },
    kapali: function (c) { ses(c, "block.iron_door.close", 0.6); }
};
var CIKIS = { acik: function (c) { c.send("§eKapı iniyor, altından çekil!"); } };
function ses(c, ad, perde) { c.getWorld().playSound("minecraft:" + ad, 0.5, 65, 5.5, 1, perde); }
function ciz(c, sira) { }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);

    var eski = hal(c);

    if (CIKIS[eski]) CIKIS[eski](c);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
    if (GIRIS[yeni]) GIRIS[yeni](c);
}
function main(c) { gec(c, SONRAKI[hal(c)]); }
```

```ipucu
Önce var mı diye bak, sonra çağır: `if (CIKIS[eski]) CIKIS[eski](c);`
```

```ipucu
Giriş işi en sonda: `if (GIRIS[yeni]) GIRIS[yeni](c);`
```

```denetim
dene("Girerken yeni halin sesi çalıyor", function (d) { d.calistir(); d.olsun(d.ses().indexOf("block.piston.extend") >= 0, "aciliyor haline girildi ama piston sesi çalmadı."); d.calistir(); d.olsun(d.ses().indexOf("block.note.chime") >= 0, "acik haline girildi ama çan sesi çalmadı."); });
dene("Uyarı yalnız acik halinden çıkarken geliyor", function (d) { d.calistir(); d.calistir(); d.olsun(!d.gordu("cekil"), "Kapı daha yeni açıldı ama \"çekil\" uyarısı geldi. Çıkış işi eski hale göre seçilmeli."); d.calistir(); d.olsun(d.gordu("cekil"), "Kapı inmeye başladı ama \"çekil\" uyarısı gelmedi."); });
dene("İşi olmayan hal scripti durdurmuyor", function (d) { for (var i = 0; i < 4; i++) d.calistir(); d.olsun(d.durum("kapi") === "kapali", "Dört basıştan sonra kapı kapali olmalı, şu an \"" + d.durum("kapi") + "\"."); });
```

## Kapıyı baştan yaz
ortam: {"dunya": "kale", "taze": true, "defterGoster": true, "kontrol": [["fonk", "main", "Kapı düğmesine bas"]]}
bravo: Düğmeye istediğin kadar bas. Kapı bir turunu bitirmeden yeni tura başlamıyor, hiçbir an ikiye bölünmüyor.

Kapının üç hali kendi kendine biter. Bunu da iki tabloya yaz: `SURE` o halde kaç tick kalınacağını, `SONRAKI` süre dolunca nereye geçileceğini söyler. `kapali` halinin süresi yoktur, birisi basana kadar bekler.

Bu, bir halin **kendi çıkışını kendi kurması** demektir. Düğmenin tek görevi ilk itmeyi vermektir.

```gorev
İki fonksiyonu yaz. `gec(c, yeni)`: hali değiştir, yazdır, çiz; o halin `SURE` değeri varsa süre dolunca `SONRAKI` haline geç. `main(c)`: kapı yalnızca `kapali` ise `aciliyor` haline geçir, başka halde hiçbir şey yapma.
```

```baslangic
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kapali";
}

function gec(c, yeni)
{

}

function main(c)
{

}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}
```

```adimlar
1. `gec` içine önce bildiğin üç satırı yaz: `setString`, `c.send`, `ciz`.
2. Altına: `if (!SURE[yeni]) return;`
3. Onun altına: `c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });`
4. `main` içine: `if (hal(c) === "kapali") gec(c, "aciliyor");`
5. **Çalıştır**'a bas, sonra **Kapı düğmesine bas**'a üst üste bas. Fazla basışlar hiçbir şeyi bozmaz.
```

```cozum
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kapali";
}

function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);

    if (!SURE[yeni]) return;

    c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });
}

function main(c)
{
    if (hal(c) === "kapali") gec(c, "aciliyor");
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}
```

```baska
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
function ciz(c, sira)
{
    for (var y = 0; y < 3; y++)
    {
        c.getWorld().fill(mappet.createBlockState(y < sira ? "minecraft:air" : "minecraft:iron_bars", 0), -1, 64 + y, 5, 1, 64 + y, 5);
    }
}
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function sirada(c) { gec(c, SONRAKI[hal(c)]); }
function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    c.send("Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
    if (SURE[yeni]) c.scheduleScript(SURE[yeni], sirada);
}
function main(c)
{
    if (hal(c) !== "kapali") return c.getSubject().sendActionBar("§7Kapı meşgul");
    gec(c, "aciliyor");
}
```

```yanlis
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
function ciz(c, sira) { }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    c.send("Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
    if (SURE[yeni]) c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });
}
function main(c) { gec(c, "aciliyor"); }
```

```yanlis
var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
function ciz(c, sira) { }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    c.send("Kapı: " + yeni);
    ciz(c, SIRA[yeni]);
    if (SURE[yeni]) c.scheduleScript(SURE[yeni], gec(c, SONRAKI[yeni]));
}
function main(c) { if (hal(c) === "kapali") gec(c, "aciliyor"); }
```

```ipucu
Süresi olmayan hal burada durur: `if (!SURE[yeni]) return;`
```

```ipucu
`scheduleScript` bir fonksiyon ister. `gec(c, ...)` yazarsan hemen çalışır, sonraya kalmaz. Sarmala: `function (c2) { gec(c2, SONRAKI[yeni]); }`
```

```denetim
dene("Kapı turunu kendi başına tamamlıyor", function (d) { d.calistir(); d.olsun(d.durum("kapi") === "aciliyor", "Basınca kapı aciliyor haline geçmeli, şu an " + (d.durum("kapi") ? "\"" + d.durum("kapi") + "\"" : "hiçbir hal yazılmadı") + "."); d.bekle(30); d.olsun(d.durum("kapi") === "acik", "Bir buçuk saniye sonra kapı acik olmalı, şu an \"" + d.durum("kapi") + "\"."); d.bekle(100); d.olsun(d.durum("kapi") === "kapali", "Tur bitince kapı kapali olmalı, şu an \"" + d.durum("kapi") + "\"."); d.olsun(d.blok(0, 64, 5) === "iron_bars", "Defterde kapali yazıyor ama çubuklar yerine inmedi."); });
dene("Üst üste basış turu bozmuyor", function (d) { for (var i = 0; i < 12; i++) { d.calistir(); d.bekle(5); } d.bekle(90); var n = d.sohbet().filter(function (m) { return /kapi.*aciliyor/.test(sade(m)); }).length; d.olsun(n === 1, "Kapı açılırken 11 kez daha basıldı. aciliyor haline 1 kez girilmeliydi, " + n + " kez girildi."); d.olsun(d.durum("kapi") === "kapali", "Son durum kapali olmalı, şu an \"" + d.durum("kapi") + "\"."); });
dene("Tur bitince yeniden açılabiliyor", function (d) { d.calistir(); d.bekle(130); d.temizle(); d.calistir(); d.olsun(d.durum("kapi") === "aciliyor", "İkinci turda kapı açılmadı, hal \"" + d.durum("kapi") + "\" olarak kaldı."); });
dene("Açılınca çubuklar kalkıyor", function (d) { d.calistir(); d.bekle(30); d.olsun(d.blok(0, 64, 5) === "air" && d.blok(0, 66, 5) === "air", "Defterde \"" + d.durum("kapi") + "\" yazıyor ama çubuklar yerinde duruyor. gec içinde ciz(c, SIRA[yeni]) çağır."); });
```

## Zor hali: kilit
ortam: {"dunya": "kale", "taze": true, "defterGoster": true, "esyalar": [{"id": "tripwire_hook", "ad": "§6Kale Anahtarı"}], "secili": 1, "kontrol": [["fonk", "main", "Kapı düğmesine bas"], ["el", 0, "Anahtarı eline al"], ["el", 1, "Elini boşalt"], "egil"]}
bravo: Beşinci hal geldi, tek bir bayrak bile eklenmedi. Kilitli kapı ile açık kapı artık aynı anda var olamaz.

Kapıya kilit gelecek. İlk akla gelen `var kilitli = true;` yazmaktır. Yazma: bu, attığın bayrakların geri dönmesidir. Kilit de bir haldir.

- `kilitli` halinde basılır, elde anahtar varsa kapı `aciliyor` haline geçer. Yoksa hal değişmez, oyuncuya neden açılmadığı söylenir.
- `kapali` halinde **eğilerek** ve anahtarla basılırsa kapı `kilitli` haline geçer.
- Kapı ilk kez kurulduğunda kilitlidir.

`anahtarVar(p)` hazır: eldeki eşya anahtarsa `true` verir.

```gorev
`main` fonksiyonunu şu kurallarla yaz:

1. `kilitli` halinde anahtarla basan kapıyı `aciliyor` haline geçirsin. Anahtarı olmayana `Kapı kilitli` ile başlayan bir mesaj gitsin.
2. `kapali` halinde **eğilerek** ve anahtarla basan kapıyı `kilitli` haline geçirsin.
3. `hal(c)` ilk değeri `kilitli` versin.
```

```baslangic
var SIRA = { kilitli: 0, kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kapali";
}

function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);

    if (!SURE[yeni]) return;

    c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });
}

function main(c)
{
    var p = c.getSubject();

    if (hal(c) === "kapali") gec(c, "aciliyor");
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}

function anahtarVar(p)
{
    return p.getMainItem().getItem().getId() === "minecraft:tripwire_hook";
}
```

```adimlar
1. `hal` fonksiyonunda sondaki `"kapali"` yazısını `"kilitli"` yap.
2. `main` içindeki eski `if` satırını sil. Yerine önce hali bir kutuya al: `var h = hal(c);`
3. Kilitli hal: `if (h === "kilitli")` içinde anahtar yoksa mesaj gönder, varsa `gec(c, "aciliyor")` de.
4. Kapalı hal: `else if (h === "kapali")` içinde eğiliyorsa ve anahtar varsa `kilitli`, değilse `aciliyor`.
5. Dene: elin boşken bas, anahtarı eline alıp bas, kapı kapanınca **Eğil** kutusunu işaretleyip bas.
```

```cozum
var SIRA = { kilitli: 0, kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };

function hal(c)
{
    return c.getServer().getStates().getString("kapi") || "kilitli";
}

function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    c.send("§7Kapı: " + yeni);
    ciz(c, SIRA[yeni]);

    if (!SURE[yeni]) return;

    c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });
}

function main(c)
{
    var p = c.getSubject(),
        h = hal(c);

    if (h === "kilitli")
    {
        if (!anahtarVar(p)) return p.send("§cKapı kilitli. Anahtarı eline al.");

        gec(c, "aciliyor");
    }
    else if (h === "kapali")
    {
        gec(c, p.isSneaking() && anahtarVar(p) ? "kilitli" : "aciliyor");
    }
}

// ---- Hazır parçalar ----

function ciz(c, sira)
{
    var w = c.getWorld(),
        cubuk = mappet.createBlockState("minecraft:iron_bars", 0);

    for (var x = -1; x <= 1; x++)
    {
        for (var y = 0; y < 3; y++)
        {
            if (y < sira) w.removeBlock(x, 64 + y, 5);
            else w.setBlock(cubuk, x, 64 + y, 5);
        }
    }
}

function anahtarVar(p)
{
    return p.getMainItem().getItem().getId() === "minecraft:tripwire_hook";
}
```

```yanlis
var SIRA = { kilitli: 0, kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
var kilitli = true;
function ciz(c, sira) { }
function anahtarVar(p) { return p.getMainItem().getItem().getId() === "minecraft:tripwire_hook"; }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kapali"; }
function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    ciz(c, SIRA[yeni]);
    if (SURE[yeni]) c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });
}
function main(c)
{
    var p = c.getSubject();
    if (p.isSneaking() && anahtarVar(p)) { kilitli = !kilitli; return; }
    if (kilitli && !anahtarVar(p)) return p.send("Kapı kilitli");
    if (hal(c) === "kapali") gec(c, "aciliyor");
}
```

```yanlis
var SIRA = { kilitli: 0, kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };
var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };
var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };
function ciz(c, sira) { }
function anahtarVar(p) { return p.getMainItem().getItem().getId() === "minecraft:tripwire_hook"; }
function hal(c) { return c.getServer().getStates().getString("kapi") || "kilitli"; }
function gec(c, yeni)
{
    c.getServer().getStates().setString("kapi", yeni);
    ciz(c, SIRA[yeni]);
    if (SURE[yeni]) c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });
}
function main(c)
{
    var p = c.getSubject(), h = hal(c);
    if (h === "kilitli" && !anahtarVar(p)) p.send("Kapı kilitli");
    gec(c, "aciliyor");
}
```

```ipucu
Mesajı gönderip çıkmak için `return` yeter: `if (!anahtarVar(p)) return p.send("§cKapı kilitli. Anahtarı eline al.");`
```

```ipucu
Eğilme: `p.isSneaking()`. Kapalı halin iki çıkışı var: `gec(c, p.isSneaking() && anahtarVar(p) ? "kilitli" : "aciliyor");`
```

```denetim
var ANAHTAR = [{ id: "tripwire_hook", ad: "Kale Anahtarı" }];
dene("Anahtarsız açılmıyor", function (d) { d.calistir(); d.olsun(d.gordu("kapi kilitli"), "Elinde anahtar olmayan oyuncuya \"Kapı kilitli\" mesajı gitmeli. Son mesaj: \"" + d.sonMesaj() + "\""); var h = d.durum("kapi"); d.olsun(h === null || h === "kilitli", "Anahtar yokken hal değişti: \"" + h + "\". Kilitli halden anahtarsız çıkılmamalı."); }, { esyalar: [], egil: false });
dene("Anahtarla açılıyor", function (d) { d.calistir(); d.olsun(d.durum("kapi") === "aciliyor", "Elinde anahtarla basan oyuncuya kapı açılmalı, hal " + (d.durum("kapi") || "değişmedi") + "."); d.bekle(130); d.olsun(d.durum("kapi") === "kapali", "Tur bitince kapı kapali olmalı, şu an \"" + d.durum("kapi") + "\"."); }, { esyalar: ANAHTAR, secili: 0 });
dene("Eğilip anahtarla basınca kilitleniyor", function (d) { d.calistir(); d.bekle(130); d.ben.egil = true; d.calistir(); d.olsun(d.durum("kapi") === "kilitli", "Kapalı kapıya eğilerek ve anahtarla basıldı. Hal kilitli olmalı, şu an \"" + d.durum("kapi") + "\"."); d.ben.egil = false; d.bosalt(); d.bekle(5); d.calistir(); d.olsun(d.durum("kapi") === "kilitli", "Kilitlenen kapı anahtarsız basışta yine açıldı. Kilit ayrı bir bayrakta değil, halin içinde durmalı."); }, { esyalar: ANAHTAR, secili: 0 });
dene("Kapalı kapıda üç ayrı basış", function (d) {
  var o = d.ortam.defter; o.setString("kapi", "kapali"); d.calistir(); d.olsun(d.durum("kapi") === "aciliyor", "Kapalı kapıya anahtarla ama eğilmeden basıldı. Hal aciliyor olmalı, şu an \"" + d.durum("kapi") + "\".");
  d.ortam.kuyruk.length = 0; o.setString("kapi", "acik"); d.ben.egil = true; d.calistir(); d.olsun(d.durum("kapi") === "acik", "Kapı açıkken basmak hiçbir şey değiştirmemeli, hal \"" + d.durum("kapi") + "\" oldu.");
  o.setString("kapi", "kapali"); d.bosalt(); d.calistir(); d.olsun(d.durum("kapi") === "aciliyor", "Kapalı kapıya eğilerek ama anahtarsız basıldı. Hal aciliyor olmalı, şu an \"" + d.durum("kapi") + "\".");
}, { esyalar: ANAHTAR, secili: 0 });
```

## Son

- Bayrak ekledikçe hal sayısı ikiye katlanır, çoğu saçmadır. Tek bir **hal** yazısı saçma halleri yok eder.
- Hali yalnızca `gec` değiştirir ve her değişim kendini yazdırır.
- Giriş işi yeni hale, çıkış işi eski hale aittir. Tabloya bakmadan çağırma, işi olmayan hal scripti durdurur.
- Süreli hal kendi çıkışını kendisi kurar. Düğme yalnızca ilk itmeyi verir.

Kapıda tek olay vardı: düğmeye basmak. Bir muhafızda olaylar çoğalır: gördü, yaklaştı, kaybetti, evine vardı. Sıradaki derste hangi olayın hangi halden nereye götürdüğünü tek tabloya yazacaksın.
