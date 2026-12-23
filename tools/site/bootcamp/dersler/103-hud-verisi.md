# Yürürken görünen gösterge
slug: hud-verisi
seviye: zor
bolum: Arayüz
sure: 13
simge: compass
ozet: Oyuncu koşarken de ekranda duran enerji göstergesi ve boss can çubuğu.
hedef: Panel, HUD ve hotbar üstü yazıdan doğru olanı seçecek, yalnız değişince yenilenen bir gösterge kuracaksın.

Araba sürerken hız göstergesine bakarsın. Göstergeyi görmek için arabayı durdurup kaputu açman gerekmez.

Panel, kaputu açmaktır: oyuncu durur, bakar, kapatır. **HUD** ise camın köşesindeki göstergedir: oyun sürerken orada durur.

## Panel yürütmez
bravo: Bilgi göründü, oyuncu hiç durmadı. Ama birkaç saniye sonra silindi.

**Çalıştır**'a bas, sonra yürümeye çalış. Olmaz: pencere açıkken klavye ve fare pencereye aittir. Bir savaşta bu, ölmek demektir.

Kısa bir bilgi için pencere gerekmez. Hızlı çubuğun üstünde bir satırlık yer vardır:

```javascript
p.sendActionBar("§bEnerji: 80");
```

Bu yazı 3 saniye durup kendiliğinden silinir.

```gorev
Pencereyi kaldır, enerjiyi hotbar üstü yazıyla göster. Sonra Çalıştır'a basıp yazı dururken yürü.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var enerji = 80;
    var ui = mappet.createUI().background();

    ui.label("§bEnerji: " + enerji).rxy(0.5, 0.4).wh(100, 12).anchor(0.5).labelAnchor(0.5);
    ui.progress(enerji / 100).rxy(0.5, 0.48).wh(100, 8).anchor(0.5);

    p.openUI(ui);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var enerji = 80;

    p.sendActionBar("§bEnerji: " + enerji);
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var enerji = 80;

    p.sendActionBar("§bEnerji: §f" + enerji + " / 100");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var enerji = 80;

    p.send("§bEnerji: " + enerji);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var enerji = 80;

    var ui = mappet.createUI();

    ui.label("§bEnerji: " + enerji).rxy(0.5, 0.9).wh(100, 12).anchor(0.5).labelAnchor(0.5);
    p.openUI(ui);
    p.sendActionBar("§bEnerji: " + enerji);
}
```

```ipucu
Pencereyle ilgili dört satırı sil, yerine tek satır yaz: `p.sendActionBar("§bEnerji: " + enerji);`
```

```denetim
dene("Pencere açılmıyor, oyuncu yürüyebiliyor", function (d) { d.calistir(); d.olsun(!d.arayuz(), "Hâlâ bir pencere açılıyor. Arka planı olmasa da pencere oyuncuyu durdurur."); });
dene("Enerji hotbar üstünde yazıyor", function (d) { d.calistir(); var y = d.aksiyon().map(function (m) { return m.replace(/§./g, ""); }); d.olsun(y.length, "Hızlı çubuğun üstünde yazı çıkmadı. sendActionBar kullan."); d.olsun(/80/.test(y[0]), "Hotbar üstünde \"" + y[0] + "\" yazıyor, 80 geçmeliydi."); });
```

## Camda duran yazı
bravo: Yazı artık silinmiyor, sen yürürken de köşede duruyor.
ortam: {"huds": {"enerji": {"morphlar": [{"morph": "{Name:\"label\",Label:\"Enerji\",Shadow:1b,AnchorX:1f}", "orto": true, "ox": 0.97, "oy": 0.3, "olcek": [48, 48, 48]}]}}}

Enerji hep görünsün istiyorsan saniyede bir hotbar yazısı yollama. O satırı başka uyarılar da kullanır, birbirini siler.

Hep duran bilgi için **HUD sahnesi** var. `enerji` adlı sahne hazır: içinde 0 numaralı bir **yazı morph'u** duruyor, yeri sağ alt köşe.

- `p.setupHUD("enerji")` sahneyi ekrana takar.
- `p.changeHUDMorph("enerji", 0, nbt)` 0 numaradaki morph'u değiştirir.

Tuzak: `setupHUD` sahneyi her seferinde **baştan** kurar. Yazıyı yenilemek için onu çağırma, yazı bir an ilk haline döner ve titrer. Bir kez tak, sonra yalnız morph'u değiştir.

```gorev
`goster(p, metin)`: sahne ekranda değilse tak, sonra 0 numaralı morph'u `etiket(metin)` ile değiştir. `main` her Çalıştır'da enerjiyi 10 azaltıyor.
```

```baslangic
function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    p.sendActionBar(metin);
}

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();

    if (!d.has("enerji"))
    {
        d.setNumber("enerji", 100);
    }

    d.add("enerji", -10);
    goster(p, "§bEnerji §f" + d.getNumber("enerji"));
}
```

```cozum
function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    if (!p.getDisplayedHUDs().has("enerji"))
    {
        p.setupHUD("enerji");
    }

    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();

    if (!d.has("enerji"))
    {
        d.setNumber("enerji", 100);
    }

    d.add("enerji", -10);
    goster(p, "§bEnerji §f" + d.getNumber("enerji"));
}
```

```baska
function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    var acik = p.getDisplayedHUDs().has("enerji");

    if (!acik && !p.setupHUD("enerji"))
    {
        p.send("§cenerji sahnesi yok");
        return;
    }

    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();

    if (!d.has("enerji"))
    {
        d.setNumber("enerji", 100);
    }

    d.add("enerji", -10);
    goster(p, "§bEnerji §f" + d.getNumber("enerji"));
}
```

```yanlis
function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    p.setupHUD("enerji");
    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();

    if (!d.has("enerji"))
    {
        d.setNumber("enerji", 100);
    }

    d.add("enerji", -10);
    goster(p, "§bEnerji §f" + d.getNumber("enerji"));
}
```

```yanlis
function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    if (!p.getDisplayedHUDs().has("enerji"))
    {
        p.setupHUD("enerji");
    }

    p.changeHUDMorph("enerji", 1, etiket(metin));
}

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();

    if (!d.has("enerji"))
    {
        d.setNumber("enerji", 100);
    }

    d.add("enerji", -10);
    goster(p, "§bEnerji §f" + d.getNumber("enerji"));
}
```

```yanlis
function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function main(c)
{
    var p = c.getSubject();
    var d = p.getStates();

    if (!d.has("enerji"))
    {
        d.setNumber("enerji", 100);
    }

    d.add("enerji", -10);
    goster(p, "§bEnerji §f" + d.getNumber("enerji"));
}
```

```ipucu
`getDisplayedHUDs()` ekrandaki sahneleri verir: `if (!p.getDisplayedHUDs().has("enerji")) { p.setupHUD("enerji"); }`
```

```denetim
function yazi(d) { var h = d.hud("enerji"); d.olsun(h, "enerji sahnesi ekranda değil. setupHUD çağrıldı mı?"); return (h.morflar[0].yazi || "").replace(/§./g, ""); }
dene("Yazı HUD'da duruyor", function (d) { d.calistir(); d.olsun(yazi(d) === "Enerji 90", "Köşede \"" + yazi(d) + "\" yazıyor, \"Enerji 90\" olmalıydı. Sahnedeki yazının numarası 0."); d.bekle(200); d.olsun(yazi(d) === "Enerji 90", "On saniye sonra yazı \"" + yazi(d) + "\" oldu."); });
dene("Sahne bir kez takılıyor", function (d) { d.calistir(); yazi(d); var no = d.hud("enerji").no; d.calistir(); d.calistir(); d.olsun(yazi(d) === "Enerji 70", "Üç çalıştırmadan sonra \"" + yazi(d) + "\" yazıyor, \"Enerji 70\" olmalıydı."); d.olsun(d.hud("enerji").no === no, "Sahne her seferinde baştan kuruldu, yazı titrer. Ekranda zaten varsa setupHUD çağırma."); });
```

## Hangi bilgi nereye?
bravo: Üç yer, üç iş. Yanlış yere koyduğun bilgi ya görünmez ya da oyuncuyu durdurur.

Kendine iki soru sor: oyuncu bir şey **seçecek** mi? Bilgi **hep** mi durmalı, yoksa bir an mı?

```gorev
Her bilgiyi en uygun yere taşı.
```

```tasi
- Marketten eşya seçmek => Panel :: Seçim için fare gerekir. Fare yalnız pencerede serbesttir.
- Klan adı yazmak => Panel :: Yazı kutusu yalnız pencerede olur.
- Kalan mermi sayısı => HUD sahnesi :: Koşarken de, ateş ederken de görünmeli.
- Boss'un canı => HUD sahnesi :: Dövüş boyunca durmalı.
- Arenada kalan süre => HUD sahnesi :: Geri sayım oynarken okunur. Saniyede bir değişir, saniyede bir yollarsın.
- "Anahtarın yok" uyarısı => Hotbar üstü yazı :: Bir an görünüp gitmesi yeter. Kapatmak için uğraştırmaz.
- "+5 altın" haberi => Hotbar üstü yazı :: Kısa haber. Toplam altını sürekli göstermek istersen o HUD'a gider.
```

## Enerji göstergesi
bravo: Koşunca iniyor, durunca doluyor. Değişmediği sürece tek paket bile gitmiyor.
ortam: {"huds": {"enerji": {"morphlar": [{"morph": "{Name:\"label\",Label:\"Enerji\",Shadow:1b,AnchorX:1f}", "orto": true, "ox": 0.97, "oy": 0.3, "olcek": [48, 48, 48]}]}}, "kontrol": ["kos"]}

Sıra gerçek göstergede: koşarken enerji insin, dururken dolsun.

Döngü saniyede dört kez dönecek. Enerji doluyken bekleyen oyuncuya saniyede dört kez "100" yollamak boşa iştir. Yirmi oyuncuda saniyede seksen paket eder.

Çözüm, **son yolladığını hatırlamak**. Yeni yazı eskisiyle aynıysa dur.

Tuzak: hatırladığın yazıyı deftere yazma. Oyuncu çıkıp girince HUD'u boş gelir ama defter "zaten yolladım" der. Oyunun açık olduğu sürece yaşayan bir değişken yeter: `sonYazi`. Sahneyi takarken onu da sil.

```gorev
1. `adim`: koşuyorsa (`p.isSprinting()`) enerji 2 azalsın, değilse 1 artsın. Hep 0 ile 100 arasında kalsın. Yeni değeri deftere geri yaz.
2. `goster`: metin son yollananla aynıysa hiçbir şey yollama.

Denemek için oyunda **Koş** kutusunu işaretle.
```

```baslangic
var sonYazi = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function adim(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return;
    }

    var d = p.getStates();
    var enerji = d.getNumber("enerji");

    goster(p, "§bEnerji §f" + enerji);

    c.scheduleScript(4, function (c2) { adim(c2, ad); });
}

function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    if (!p.getStates().has("enerji"))
    {
        p.getStates().setNumber("enerji", 100);
    }

    p.setupHUD("enerji");
    delete sonYazi[ad];
    adim(c, ad);
}
```

```cozum
var sonYazi = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    var ad = p.getName();

    if (sonYazi[ad] === metin)
    {
        return;
    }

    sonYazi[ad] = metin;
    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function adim(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return;
    }

    var d = p.getStates();
    var enerji = d.getNumber("enerji") + (p.isSprinting() ? -2 : 1);

    enerji = Math.max(0, Math.min(100, enerji));
    d.setNumber("enerji", enerji);
    goster(p, "§bEnerji §f" + enerji);

    c.scheduleScript(4, function (c2) { adim(c2, ad); });
}

function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    if (!p.getStates().has("enerji"))
    {
        p.getStates().setNumber("enerji", 100);
    }

    p.setupHUD("enerji");
    delete sonYazi[ad];
    adim(c, ad);
}
```

```baska
var sonYazi = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    if (sonYazi[p.getName()] !== metin)
    {
        p.changeHUDMorph("enerji", 0, etiket(metin));
        sonYazi[p.getName()] = metin;
    }
}

function adim(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return;
    }

    var d = p.getStates();
    var enerji = d.getNumber("enerji");

    if (p.isSprinting())
    {
        enerji = Math.max(0, enerji - 2);
    }
    else if (enerji < 100)
    {
        enerji++;
    }

    d.setNumber("enerji", enerji);
    goster(p, "§bEnerji §f" + enerji);

    c.scheduleScript(4, function (c2) { adim(c2, ad); });
}

function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    if (!p.getStates().has("enerji"))
    {
        p.getStates().setNumber("enerji", 100);
    }

    p.setupHUD("enerji");
    delete sonYazi[ad];
    adim(c, ad);
}
```

```yanlis
var sonYazi = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    var ad = p.getName();

    p.setupHUD("enerji");
    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function adim(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return;
    }

    var d = p.getStates();
    var enerji = d.getNumber("enerji") + (p.isSprinting() ? -2 : 1);

    enerji = Math.max(0, Math.min(100, enerji));
    d.setNumber("enerji", enerji);
    goster(p, "§bEnerji §f" + enerji);

    c.scheduleScript(4, function (c2) { adim(c2, ad); });
}

function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    if (!p.getStates().has("enerji"))
    {
        p.getStates().setNumber("enerji", 100);
    }

    p.setupHUD("enerji");
    delete sonYazi[ad];
    adim(c, ad);
}
```

```yanlis
var sonYazi = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    var ad = p.getName();

    if (sonYazi[ad] === metin)
    {
        return;
    }

    sonYazi[ad] = metin;
    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function adim(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return;
    }

    var d = p.getStates();
    var enerji = d.getNumber("enerji") + (p.isSprinting() ? -2 : 1);

    d.setNumber("enerji", enerji);
    goster(p, "§bEnerji §f" + enerji);

    c.scheduleScript(4, function (c2) { adim(c2, ad); });
}

function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    if (!p.getStates().has("enerji"))
    {
        p.getStates().setNumber("enerji", 100);
    }

    p.setupHUD("enerji");
    delete sonYazi[ad];
    adim(c, ad);
}
```

```yanlis
var sonYazi = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:1f}');

    nbt.setString("Label", metin);

    return nbt;
}

function goster(p, metin)
{
    var ad = p.getName();

    if (sonYazi[ad] === metin)
    {
        return;
    }

    sonYazi[ad] = metin;
    p.changeHUDMorph("enerji", 0, etiket(metin));
}

function adim(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return;
    }

    var d = p.getStates();
    var enerji = d.getNumber("enerji") + (p.isSprinting() ? -2 : 1);

    enerji = Math.max(0, Math.min(100, enerji));
    d.setNumber("enerji", enerji);
    goster(p, "§bEnerji §f" + enerji);

    c.scheduleScript(4, function (c2) { adim(c2, ad); });
}

function main(c)
{
    var p = c.getSubject();
    var ad = p.getName();

    if (!p.getStates().has("enerji"))
    {
        p.getStates().setNumber("enerji", 100);
    }

    p.setupHUD("enerji");
    adim(c, ad);
}
```

```ipucu
Sınırlamak için: `Math.max(0, Math.min(100, enerji))`. Tekrarı kesmek için `goster`in başında: `if (sonYazi[ad] === metin) { return; }`
```

```denetim
function enerji(d) { var h = d.hud("enerji"); d.olsun(h, "enerji sahnesi ekranda değil."); var m = /(-?\d+)\s*$/.exec((h.morflar[0].yazi || "").replace(/§./g, "")); d.olsun(m, "Göstergede sayı yok: \"" + h.morflar[0].yazi + "\"."); return Number(m[1]); }
function say(d) { var eski = d.ortam.hudMorph, k = { n: 0 }; d.ortam.hudMorph = function () { k.n++; return eski.apply(this, arguments); }; return k; }
dene("Koşunca iniyor, durunca doluyor", function (d) { d.calistir(); d.olsun(enerji(d) === 100, "Başta 100 olmalıydı, " + enerji(d) + " yazıyor."); d.ben.kos = true; d.bekle(100); var a = enerji(d); d.olsun(a >= 56 && a <= 64, "Beş saniye koşunca enerji 100'den 60 civarına inmeliydi, " + a + " yazıyor."); d.ben.kos = false; d.bekle(50); d.olsun(enerji(d) > a, "Oyuncu durdu ama enerji " + a + " iken " + enerji(d) + " oldu, artmalıydı."); });
dene("0 ile 100 arasında kalıyor", function (d) { d.calistir(); d.bekle(60); d.olsun(enerji(d) === 100, "Dolu enerji beklerken " + enerji(d) + " oldu. 100'ü geçmesin."); d.ben.kos = true; d.bekle(400); d.olsun(enerji(d) === 0, "Uzun koşudan sonra " + enerji(d) + " yazıyor, 0 olmalıydı."); });
dene("Değişmeyince paket gitmiyor", function (d) { d.calistir(); d.bekle(10); var no = d.hud("enerji").no, k = say(d); d.bekle(200); d.olsun(k.n === 0, "Enerji on saniye boyunca 100'dü ama göstergeye " + k.n + " kez yeni morph yollandı. Son yazıyla karşılaştır."); d.ben.kos = true; d.bekle(100); d.olsun(k.n >= 18, "Beş saniye koşuldu, gösterge yalnız " + k.n + " kez yenilendi."); d.olsun(d.hud("enerji").no === no, "Sahne koşarken baştan kuruluyor. setupHUD yalnız başta bir kez çağrılmalı."); });
dene("Yeniden girince gösterge doğru", function (d) { d.calistir(); d.bekle(10); d.oyuncu.closeAllHUD(); d.ortam.kuyruk = []; d.calistir(); d.bekle(10); var h = d.hud("enerji"), y = h ? h.morflar[0].yazi.replace(/§./g, "") : "boş"; d.olsun(/100/.test(y), "Oyuncu çıkıp girdi, sahne yeniden takıldı ama köşede \"" + y + "\" yazıyor. Takarken sonYazi kaydını da sil, yoksa script \"zaten yolladım\" sanır."); });
```

## Yetmiyor!
bravo: Kısa uyarı, kısa ömürlü yere.

Oyuncu 30 enerji isteyen bir atılma yapmak istedi, 12 enerjisi var. Ona "Enerjin yetmiyor" demek istiyorsun.

```secenek
- [ ] `p.openUI(...)` ile uyarı penceresi aç :: Dövüşün ortasında oyuncunun elinden klavyeyi alırsın. Pencereyi kapatana kadar vurulur.
- [x] `p.sendActionBar("§cEnerjin yetmiyor")` :: Tam yeri. Gözünün önünde çıkar, üç saniyede silinir, oyunu durdurmaz.
- [ ] `p.setupHUD("yetmiyor")` ile yeni bir sahne tak :: Sahne sen kapatana ya da süresi dolana kadar durur. Bir anlık uyarı için kapatma işi çıkarırsın.
- [ ] `p.send("§cEnerjin yetmiyor")` :: Yanlış değil ama sohbete düşer. Üst üste basan oyuncunun sohbeti bu satırla dolar.
```

## Zor hali: boss can çubuğu
bravo: Savaşan herkes aynı çubuğu görüyor, uzaklaşandan ve savaş bitince siliniyor.
ortam: {"huds": {"boss": {"morphlar": [{"morph": "{Name:\"label\",Label:\"\",Shadow:1b,AnchorX:0.5f}", "orto": true, "ox": 0.5, "oy": 0.76, "olcek": [48, 48, 48]}]}}, "varliklar": [["zombie", 0.5, 7, {"can": 60, "ad": "Gölge"}]], "oyuncular": ["Ece", "Kaan"]}

Boss'un canı tek ama bakan çok. Her oyuncunun kendi HUD'u var, hepsini sen beslersin.

Kural şöyle: boss yaşıyor ve oyuncu **yakındaysa** çubuk görünür, yoksa kapanır. `son[ad]` oyuncuya en son yolladığın yazıyı tutar. Boşsa ekranında çubuk yok demektir.

HUD sahnesinin ayarlarında bir de **Genel** anahtarı var: açarsan sahne o dünyadaki herkese birden gider. Uzaktakiler de göreceği için burada kapalı.

```gorev
`bossAdim` içinde her oyuncu için:

1. Görmesi gerekmiyorsa ve ekranında çubuk varsa `closeHUD("boss")` de, kaydını sil.
2. Görmesi gerekiyorsa ve yazı değiştiyse: ilk kez ise sahneyi tak, sonra morph'u değiştir.
3. Boss ölünce döngü dursun, çubuklar kapansın.

Denemek için Çalıştır'dan sonra bossa vur.
```

```baslangic
var son = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0.5f}');

    nbt.setString("Label", metin);

    return nbt;
}

function cubuk(oran)
{
    var dolu = Math.ceil(oran * 30);

    return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");
}

function yakin(p, boss)
{
    var a = p.getPosition();
    var b = boss.getPosition();

    return Math.abs(a.x - b.x) < 24 && Math.abs(a.z - b.z) < 24;
}

function bossAdim(c, uuid)
{
    var boss = c.getServer().getEntity(uuid);
    var yasiyor = !!boss && boss.getHp() > 0;
    var metin = yasiyor ? "§fGölge " + cubuk(boss.getHp() / boss.getMaxHp()) : "";
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var p = liste.get(i);
        var ad = p.getName();

        // Çubuğu burada tak, değiştir ya da kapat
    }

    if (yasiyor)
    {
        c.scheduleScript(4, function (c2) { bossAdim(c2, uuid); });
    }
}

function main(c)
{
    var liste = c.getWorld().getEntities(0, 64, 7, 10);

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getName() === "Gölge")
        {
            bossAdim(c, liste.get(i).getUniqueId());
        }
    }
}
```

```cozum
var son = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0.5f}');

    nbt.setString("Label", metin);

    return nbt;
}

function cubuk(oran)
{
    var dolu = Math.ceil(oran * 30);

    return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");
}

function yakin(p, boss)
{
    var a = p.getPosition();
    var b = boss.getPosition();

    return Math.abs(a.x - b.x) < 24 && Math.abs(a.z - b.z) < 24;
}

function bossAdim(c, uuid)
{
    var boss = c.getServer().getEntity(uuid);
    var yasiyor = !!boss && boss.getHp() > 0;
    var metin = yasiyor ? "§fGölge " + cubuk(boss.getHp() / boss.getMaxHp()) : "";
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var p = liste.get(i);
        var ad = p.getName();

        if (!yasiyor || !yakin(p, boss))
        {
            if (son[ad])
            {
                p.closeHUD("boss");
                delete son[ad];
            }
        }
        else if (son[ad] !== metin)
        {
            if (!son[ad])
            {
                p.setupHUD("boss");
            }

            p.changeHUDMorph("boss", 0, etiket(metin));
            son[ad] = metin;
        }
    }

    if (yasiyor)
    {
        c.scheduleScript(4, function (c2) { bossAdim(c2, uuid); });
    }
}

function main(c)
{
    var liste = c.getWorld().getEntities(0, 64, 7, 10);

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getName() === "Gölge")
        {
            bossAdim(c, liste.get(i).getUniqueId());
        }
    }
}
```

```baska
var son = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0.5f}');

    nbt.setString("Label", metin);

    return nbt;
}

function cubuk(oran)
{
    var dolu = Math.ceil(oran * 30);

    return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");
}

function yakin(p, boss)
{
    var a = p.getPosition();
    var b = boss.getPosition();

    return Math.abs(a.x - b.x) < 24 && Math.abs(a.z - b.z) < 24;
}

function bossAdim(c, uuid)
{
    var boss = c.getServer().getEntity(uuid);
    var yasiyor = !!boss && boss.getHp() > 0;
    var metin = yasiyor ? "§fGölge " + cubuk(boss.getHp() / boss.getMaxHp()) : "";
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var p = liste.get(i);
        var ad = p.getName();

        var yeni = yasiyor && yakin(p, boss) ? metin : "";
        var eski = son[ad] || "";

        if (yeni === eski)
        {
            continue;
        }

        son[ad] = yeni;

        if (!yeni)
        {
            p.closeHUD("boss");
            continue;
        }

        if (!eski)
        {
            p.setupHUD("boss");
        }

        p.changeHUDMorph("boss", 0, etiket(yeni));
    }

    if (yasiyor)
    {
        c.scheduleScript(4, function (c2) { bossAdim(c2, uuid); });
    }
}

function main(c)
{
    var liste = c.getWorld().getEntities(0, 64, 7, 10);

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getName() === "Gölge")
        {
            bossAdim(c, liste.get(i).getUniqueId());
        }
    }
}
```

```yanlis
var son = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0.5f}');

    nbt.setString("Label", metin);

    return nbt;
}

function cubuk(oran)
{
    var dolu = Math.ceil(oran * 30);

    return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");
}

function yakin(p, boss)
{
    var a = p.getPosition();
    var b = boss.getPosition();

    return Math.abs(a.x - b.x) < 24 && Math.abs(a.z - b.z) < 24;
}

function bossAdim(c, uuid)
{
    var boss = c.getServer().getEntity(uuid);
    var yasiyor = !!boss && boss.getHp() > 0;
    var metin = yasiyor ? "§fGölge " + cubuk(boss.getHp() / boss.getMaxHp()) : "";
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var p = liste.get(i);
        var ad = p.getName();

        if (yasiyor && yakin(p, boss))
        {
            p.setupHUD("boss");
            p.changeHUDMorph("boss", 0, etiket(metin));
        }
        else
        {
            p.closeHUD("boss");
        }
    }

    if (yasiyor)
    {
        c.scheduleScript(4, function (c2) { bossAdim(c2, uuid); });
    }
}

function main(c)
{
    var liste = c.getWorld().getEntities(0, 64, 7, 10);

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getName() === "Gölge")
        {
            bossAdim(c, liste.get(i).getUniqueId());
        }
    }
}
```

```yanlis
var son = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0.5f}');

    nbt.setString("Label", metin);

    return nbt;
}

function cubuk(oran)
{
    var dolu = Math.ceil(oran * 30);

    return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");
}

function yakin(p, boss)
{
    var a = p.getPosition();
    var b = boss.getPosition();

    return Math.abs(a.x - b.x) < 24 && Math.abs(a.z - b.z) < 24;
}

function bossAdim(c, uuid)
{
    var boss = c.getServer().getEntity(uuid);
    var yasiyor = !!boss && boss.getHp() > 0;
    var metin = yasiyor ? "§fGölge " + cubuk(boss.getHp() / boss.getMaxHp()) : "";
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var p = liste.get(i);
        var ad = p.getName();

        if (!yasiyor || !yakin(p, boss))
        {
            if (son[ad])
            {
                p.closeHUD("boss");
            }
        }
        else if (son[ad] !== metin)
        {
            if (!son[ad])
            {
                p.setupHUD("boss");
            }

            p.changeHUDMorph("boss", 0, etiket(metin));
            son[ad] = metin;
        }
    }

    if (yasiyor)
    {
        c.scheduleScript(4, function (c2) { bossAdim(c2, uuid); });
    }
}

function main(c)
{
    var liste = c.getWorld().getEntities(0, 64, 7, 10);

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getName() === "Gölge")
        {
            bossAdim(c, liste.get(i).getUniqueId());
        }
    }
}
```

```yanlis
var son = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0.5f}');

    nbt.setString("Label", metin);

    return nbt;
}

function cubuk(oran)
{
    var dolu = Math.ceil(oran * 30);

    return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");
}

function yakin(p, boss)
{
    var a = p.getPosition();
    var b = boss.getPosition();

    return Math.abs(a.x - b.x) < 24 && Math.abs(a.z - b.z) < 24;
}

function bossAdim(c, uuid)
{
    var boss = c.getServer().getEntity(uuid);
    var yasiyor = !!boss && boss.getHp() > 0;
    var metin = yasiyor ? "§fGölge " + cubuk(boss.getHp() / boss.getMaxHp()) : "";
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var p = liste.get(i);
        var ad = p.getName();

        if (!yasiyor)
        {
            if (son[ad])
            {
                p.closeHUD("boss");
                delete son[ad];
            }
        }
        else if (son[ad] !== metin)
        {
            if (!son[ad])
            {
                p.setupHUD("boss");
            }

            p.changeHUDMorph("boss", 0, etiket(metin));
            son[ad] = metin;
        }
    }

    if (yasiyor)
    {
        c.scheduleScript(4, function (c2) { bossAdim(c2, uuid); });
    }
}

function main(c)
{
    var liste = c.getWorld().getEntities(0, 64, 7, 10);

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getName() === "Gölge")
        {
            bossAdim(c, liste.get(i).getUniqueId());
        }
    }
}
```

```ipucu
Üç durumu ayır: görmemeli, ilk kez görecek, zaten görüyor. Uzaklaşınca `delete son[ad]` demezsen oyuncu geri geldiğinde "zaten görüyor" sanırsın ve sahne hiç takılmaz.
```

```denetim
function boss(d) { return d.ortam.varliklar.filter(function (v) { return v._.ad === "Gölge"; })[0]; }
function dolu(d, kim) { var h = d.hud("boss", kim); return h ? ((h.morflar[0].yazi || "").split("§8")[0].match(/\|/g) || []).length : -1; }
dene("Savaşan herkes aynı canı görüyor", function (d) { var e = d.ortam.sunucu.getPlayer("Ece"); d.calistir(); d.bekle(10); d.olsun(dolu(d) === 30, d.hud("boss") ? "Boss dipdiri ama çubukta " + dolu(d) + " dolu çizgi var, 30 olmalıydı." : "Çalıştır'dan sonra ekranında boss çubuğu yok."); d.vur(boss(d), 30); d.bekle(10); d.olsun(dolu(d) === 15, "Boss'un canı yarıya indi, çubukta " + dolu(d) + " dolu çizgi var, 15 olmalıydı."); d.olsun(dolu(d, e) === 15, "Ece de orada savaşıyor ama " + (dolu(d, e) < 0 ? "ekranında çubuk yok." : "çubuğunda " + dolu(d, e) + " dolu çizgi var.")); });
dene("Uzaklaşınca kapanıyor, dönünce geliyor", function (d) { var k = d.ortam.sunucu.getPlayer("Kaan"), x = k._.x, z = k._.z; d.calistir(); d.bekle(10); d.olsun(dolu(d, k) === 30, "Kaan boss'un yanında ama ekranında çubuk yok."); k.setPosition(80, 64, 80); d.bekle(10); d.olsun(dolu(d, k) < 0, "Kaan 80 blok uzaklaştı, çubuk hâlâ ekranında."); k.setPosition(x, 64, z); d.bekle(10); d.olsun(dolu(d, k) === 30, "Kaan geri döndü ama çubuk gelmedi. Kapatırken kaydını da sil."); });
dene("Can değişmeyince titremiyor", function (d) { d.calistir(); d.bekle(10); d.olsun(d.hud("boss"), "Ekranında boss çubuğu yok."); var no = d.hud("boss").no, n = 0, eski = d.ortam.hudMorph; d.ortam.hudMorph = function () { n++; return eski.apply(this, arguments); }; d.bekle(100); d.olsun(d.hud("boss").no === no, "Boss'a kimse vurmadı ama sahne durmadan baştan kuruluyor."); d.olsun(n === 0, "Boss'un canı değişmedi ama çubuk " + n + " kez yollandı."); });
dene("Boss ölünce iş bitiyor", function (d) { d.calistir(); d.bekle(10); d.olsun(d.hud("boss"), "Ekranında boss çubuğu yok."); d.vur(boss(d), 200); d.bekle(30); d.olsun(!d.hud("boss"), "Boss öldü, çubuk hâlâ ekranda."); d.olsun(d.ortam.kuyruk.length === 0, "Boss öldü ama döngü hâlâ dönüyor."); });
```

## Kendi oyununda yap

Sahneyi panelde bir kez kurarsın, sonrası scriptin işi.

```liste
- **HUD sahneleri** bölümünde `enerji` adında bir sahne kur. :: **Morph** kartındaki düğmeden listeyi aç, sağ tıkla, **HUD morph ekle** de. Morph olarak `label` seç.
- Yazıyı sağ alt köşeye yerleştir. :: **Ortografik** anahtarını aç. X ekranın solundan, Y altından sayılır: 0.97 ve 0.3 sağ alta yakındır.
- Enerji scriptini kopyala, kendine çalıştır, koş. :: `/mp script exec @s <script adı>` yaz. Koşarken sayı inmeli, köşede durmalı. Scripti ikinci kez çalıştırırsan ikinci bir döngü başlar, enerji iki kat hızlı iner. **Canlı panel** dersindeki `donuyor` numarası burada da iş görür.
- Scripti oyuncu girişine bağla. :: **Sunucu ayarları** bölümünde **Oyuncu: giriş yaptı** satırını seç, scripti ekle. Böylece herkesin göstergesi kendiliğinden gelir.
- F1'e bas. :: Sahnenin **F1'de gizle** anahtarı açıksa gösterge de saklanır, ekran görüntüsü temiz çıkar.
```

## Son

- Seçim ve yazı için panel, sürekli bilgi için HUD, anlık uyarı için hotbar üstü yazı.
- `setupHUD` bir kez, `changeHUDMorph` değiştikçe.
- Son yolladığını bir değişkende hatırla; aynıysa yollama.
- Oyuncu uzaklaşınca, çıkınca, iş bitince göstergeyi kapat ve kaydını sil.

Artık elinde hepsi var: panel, form denetimi, canlı güncelleme, çizim. Sıradaki derste bunları tek bir yerde birleştirip **gerçek bir market** kuracaksın. Hile denemelerine dayanacak cinsten.
