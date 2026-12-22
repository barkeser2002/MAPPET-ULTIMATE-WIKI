# Zaman aşımı
slug: zaman-asimi
seviye: zor
bolum: Durum makinesi
sure: 14
simge: clock
ozet: Bir hal sonsuza kadar beklememeli. Süresi dolan düşsün, eskiyen zamanlama kimseyi rahatsız etmesin.
hedef: Takılan hallere süre koyacak, eskiyen zamanlamayı jetonla yok sayacak ve sunucu kapanıp açılınca işi toparlayacaksın.

Pizzacıya sipariş verdin, telefon düştü. Pizzacı seni sonsuza kadar beklemez: on dakika sonra siparişi iptal eder. Geç gelip "pizzam nerede" dersen yenisini vermen gerekir.

Durum makinesindeki her bekleyişin böyle bir sınırı olmalı. Çünkü beklenen olay bazen **hiç gelmez**: oyuncu çıkar, yol kapanır, sunucu kapanır.

## Takılan muhafız
ortam: {"dunya": "nobet", "taze": true, "defterGoster": true, "varliklar": [["villager_golem", 0.5, 4.5]], "bloklar": [["cobblestone", -2, 64, 8],["cobblestone", -2, 65, 8],["cobblestone", -2, 66, 8],["cobblestone", -1, 64, 8],["cobblestone", -1, 65, 8],["cobblestone", -1, 66, 8],["cobblestone", 0, 64, 8],["cobblestone", 0, 65, 8],["cobblestone", 0, 66, 8],["cobblestone", 1, 64, 8],["cobblestone", 1, 65, 8],["cobblestone", 1, 66, 8],["cobblestone", 2, 64, 8],["cobblestone", 2, 65, 8],["cobblestone", 2, 66, 8],["cobblestone", 3, 64, 8],["cobblestone", 3, 65, 8],["cobblestone", 3, 66, 8]]}
bravo: Muhafız beş saniye uğraştı, sonra yerine ışınlandı. Hiçbir hal artık sonsuza kadar sürmüyor.

Muhafız `donuyor` halinde nöbet yerine yürüyor. Biri yolun ortasına duvar örmüş. `vardi` hiç gelmiyor ve muhafız duvarın önünde sonsuza kadar bekliyor.

Çözümün iki parçası var. Hale **girerken** saati yaz. Her turda bak: bu halde ne zamandır duruyorum? Süre dolduysa başka bir çıkış kullan. `ENCOK` tablosu hangi halde en çok kaç saniye kalınacağını tutar.

Saat için `Date.now()` kullan. Bu sayı milisaniyedir, saniyeyi 1000 ile çarparsın.

```gorev
`gec` içinde deftere `muhafiz_zaman` adıyla o anki saati yaz. `don` içinde süre `ENCOK[hal]` saniyeyi geçtiyse muhafızı `NOBET` noktasına koy ve `sakin` haline geçir.
```

```baslangic
var NOBET = { x: 0.5, z: 12.5 },
    ENCOK = { donuyor: 5 };

function gec(c, yeni)
{
    var d = c.getServer().getStates();

    d.setString("muhafiz", yeni);
    c.send("§7Muhafız: §e" + yeni);
}

function don(c, g)
{
    var d = c.getServer().getStates(),
        hal = d.getString("muhafiz");

    if (hal !== "donuyor") return;

    if (yuru(c, g, NOBET, 0.3)) gec(c, "sakin");

    c.scheduleScript(1, function (c2) { don(c2, g); });
}

function main(c)
{
    gec(c, "donuyor");
    don(c, muhafiz(c));
}

// ---- Hazır parçalar ----

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

/** Hedefe bir adım atar. Vardıysa true. Önünde duvar varsa olduğu yerde kalır. */
function yuru(c, g, hedef, hiz)
{
    var w = c.getWorld(),
        k = g.getPosition(),
        dx = hedef.x - k.x,
        dz = hedef.z - k.z,
        u = Math.sqrt(dx * dx + dz * dz);

    if (u <= hiz)
    {
        g.setPosition(hedef.x, k.y, hedef.z);

        return true;
    }

    var x = k.x + dx / u * hiz,
        z = k.z + dz / u * hiz,
        on = z + dz / u * 0.7;

    if (w.getBlock(Math.floor(x), 64, Math.floor(on)).hasCollision(w, Math.floor(x), 64, Math.floor(on))) return false;

    g.setPosition(x, k.y, z);

    return false;
}
```

```adimlar
1. `gec` içine, `setString` satırının altına yaz: `d.setNumber("muhafiz_zaman", Date.now());`
2. `don` içinde, `yuru` satırının üstüne süre denetimini koy: `if (Date.now() - d.getNumber("muhafiz_zaman") > ENCOK[hal] * 1000)`
3. Süslü parantez içinde iki iş: `g.setPosition(NOBET.x, 64, NOBET.z);` ve `gec(c, "sakin");`
4. Alttaki `if` satırının başına `else` ekle. Süresi dolan artık yürümesin.
5. **Çalıştır**'a bas ve beş saniye bekle.
```

```cozum
var NOBET = { x: 0.5, z: 12.5 },
    ENCOK = { donuyor: 5 };

function gec(c, yeni)
{
    var d = c.getServer().getStates();

    d.setString("muhafiz", yeni);
    d.setNumber("muhafiz_zaman", Date.now());
    c.send("§7Muhafız: §e" + yeni);
}

function don(c, g)
{
    var d = c.getServer().getStates(),
        hal = d.getString("muhafiz");

    if (hal !== "donuyor") return;

    if (Date.now() - d.getNumber("muhafiz_zaman") > ENCOK[hal] * 1000)
    {
        g.setPosition(NOBET.x, 64, NOBET.z);
        gec(c, "sakin");
    }
    else if (yuru(c, g, NOBET, 0.3)) gec(c, "sakin");

    c.scheduleScript(1, function (c2) { don(c2, g); });
}

function main(c)
{
    gec(c, "donuyor");
    don(c, muhafiz(c));
}

// ---- Hazır parçalar ----

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

/** Hedefe bir adım atar. Vardıysa true. Önünde duvar varsa olduğu yerde kalır. */
function yuru(c, g, hedef, hiz)
{
    var w = c.getWorld(),
        k = g.getPosition(),
        dx = hedef.x - k.x,
        dz = hedef.z - k.z,
        u = Math.sqrt(dx * dx + dz * dz);

    if (u <= hiz)
    {
        g.setPosition(hedef.x, k.y, hedef.z);

        return true;
    }

    var x = k.x + dx / u * hiz,
        z = k.z + dz / u * hiz,
        on = z + dz / u * 0.7;

    if (w.getBlock(Math.floor(x), 64, Math.floor(on)).hasCollision(w, Math.floor(x), 64, Math.floor(on))) return false;

    g.setPosition(x, k.y, z);

    return false;
}
```

```baska
var NOBET = { x: 0.5, z: 12.5 },
    ENCOK = { donuyor: 5 };

function gec(c, yeni)
{
    var d = c.getServer().getStates();

    d.setString("muhafiz", yeni);
    d.setNumber("muhafiz_zaman", Date.now());
    c.send("§7Muhafız: §e" + yeni);
}

function don(c, g)
{
    var d = c.getServer().getStates(),
        hal = d.getString("muhafiz");

    if (hal !== "donuyor") return;

    if (Date.now() - d.getNumber("muhafiz_zaman") >= ENCOK[hal] * 1000)
    {
        gec(c, "sakin");
        g.setPosition(NOBET.x, 64, NOBET.z);
        return;
    }

    if (yuru(c, g, NOBET, 0.3)) gec(c, "sakin");

    c.scheduleScript(1, function (c2) { don(c2, g); });
}

function main(c)
{
    gec(c, "donuyor");
    don(c, muhafiz(c));
}

// ---- Hazır parçalar ----

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

/** Hedefe bir adım atar. Vardıysa true. Önünde duvar varsa olduğu yerde kalır. */
function yuru(c, g, hedef, hiz)
{
    var w = c.getWorld(),
        k = g.getPosition(),
        dx = hedef.x - k.x,
        dz = hedef.z - k.z,
        u = Math.sqrt(dx * dx + dz * dz);

    if (u <= hiz)
    {
        g.setPosition(hedef.x, k.y, hedef.z);

        return true;
    }

    var x = k.x + dx / u * hiz,
        z = k.z + dz / u * hiz,
        on = z + dz / u * 0.7;

    if (w.getBlock(Math.floor(x), 64, Math.floor(on)).hasCollision(w, Math.floor(x), 64, Math.floor(on))) return false;

    g.setPosition(x, k.y, z);

    return false;
}
```

```yanlis
var NOBET = { x: 0.5, z: 12.5 },
    ENCOK = { donuyor: 5 };

function gec(c, yeni)
{
    var d = c.getServer().getStates();

    d.setString("muhafiz", yeni);
    c.send("§7Muhafız: §e" + yeni);
}

function don(c, g)
{
    var d = c.getServer().getStates(),
        hal = d.getString("muhafiz");

    if (hal !== "donuyor") return;

    if (Date.now() - d.getNumber("muhafiz_zaman") > ENCOK[hal] * 1000)
    {
        g.setPosition(NOBET.x, 64, NOBET.z);
        gec(c, "sakin");
    }
    else if (yuru(c, g, NOBET, 0.3)) gec(c, "sakin");

    c.scheduleScript(1, function (c2) { don(c2, g); });
}

function main(c)
{
    gec(c, "donuyor");
    don(c, muhafiz(c));
}

// ---- Hazır parçalar ----

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

/** Hedefe bir adım atar. Vardıysa true. Önünde duvar varsa olduğu yerde kalır. */
function yuru(c, g, hedef, hiz)
{
    var w = c.getWorld(),
        k = g.getPosition(),
        dx = hedef.x - k.x,
        dz = hedef.z - k.z,
        u = Math.sqrt(dx * dx + dz * dz);

    if (u <= hiz)
    {
        g.setPosition(hedef.x, k.y, hedef.z);

        return true;
    }

    var x = k.x + dx / u * hiz,
        z = k.z + dz / u * hiz,
        on = z + dz / u * 0.7;

    if (w.getBlock(Math.floor(x), 64, Math.floor(on)).hasCollision(w, Math.floor(x), 64, Math.floor(on))) return false;

    g.setPosition(x, k.y, z);

    return false;
}
```

```yanlis
var NOBET = { x: 0.5, z: 12.5 },
    ENCOK = { donuyor: 5 };

function gec(c, yeni)
{
    var d = c.getServer().getStates();

    d.setString("muhafiz", yeni);
    d.setNumber("muhafiz_zaman", Date.now());
    c.send("§7Muhafız: §e" + yeni);
}

function don(c, g)
{
    var d = c.getServer().getStates(),
        hal = d.getString("muhafiz");

    if (hal !== "donuyor") return;

    if (Date.now() - d.getNumber("muhafiz_zaman") > ENCOK[hal])
    {
        g.setPosition(NOBET.x, 64, NOBET.z);
        gec(c, "sakin");
    }
    else if (yuru(c, g, NOBET, 0.3)) gec(c, "sakin");

    c.scheduleScript(1, function (c2) { don(c2, g); });
}

function main(c)
{
    gec(c, "donuyor");
    don(c, muhafiz(c));
}

// ---- Hazır parçalar ----

function muhafiz(c)
{
    var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);

    for (var i = 0; i < l.size(); i++)
    {
        if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);
    }

    return null;
}

/** Hedefe bir adım atar. Vardıysa true. Önünde duvar varsa olduğu yerde kalır. */
function yuru(c, g, hedef, hiz)
{
    var w = c.getWorld(),
        k = g.getPosition(),
        dx = hedef.x - k.x,
        dz = hedef.z - k.z,
        u = Math.sqrt(dx * dx + dz * dz);

    if (u <= hiz)
    {
        g.setPosition(hedef.x, k.y, hedef.z);

        return true;
    }

    var x = k.x + dx / u * hiz,
        z = k.z + dz / u * hiz,
        on = z + dz / u * 0.7;

    if (w.getBlock(Math.floor(x), 64, Math.floor(on)).hasCollision(w, Math.floor(x), 64, Math.floor(on))) return false;

    g.setPosition(x, k.y, z);

    return false;
}
```

```ipucu
Saati her turda değil, hale girerken bir kez yazarsın. `don` içinde yazarsan süre hep sıfırdan başlar ve hiç dolmaz.
```

```ipucu
Geçen süre: `Date.now() - d.getNumber("muhafiz_zaman")`. Beş saniye 5000 eder: `ENCOK[hal] * 1000`
```

```denetim
var DUVARLI = { varliklar: [["villager_golem", 0.5, 4.5]], bloklar: [["cobblestone", -2, 64, 8],["cobblestone", -2, 65, 8],["cobblestone", -2, 66, 8],["cobblestone", -1, 64, 8],["cobblestone", -1, 65, 8],["cobblestone", -1, 66, 8],["cobblestone", 0, 64, 8],["cobblestone", 0, 65, 8],["cobblestone", 0, 66, 8],["cobblestone", 1, 64, 8],["cobblestone", 1, 65, 8],["cobblestone", 1, 66, 8],["cobblestone", 2, 64, 8],["cobblestone", 2, 65, 8],["cobblestone", 2, 66, 8],["cobblestone", 3, 64, 8],["cobblestone", 3, 65, 8],["cobblestone", 3, 66, 8]] };
dene("Duvarın önünde sonsuza kadar kalmıyor", function (d) { d.calistir(); d.bekle(80); d.olsun(d.durum("muhafiz") === "donuyor", "Daha dört saniye geçti ama muhafız " + d.durum("muhafiz") + " halinde. Süre 5 saniye, 1000 ile çarpmayı unutma."); d.bekle(40); d.olsun(d.durum("muhafiz") === "sakin", "Altı saniye geçti, muhafız hâlâ " + d.durum("muhafiz") + " halinde bekliyor."); }, DUVARLI);
dene("Süre dolunca nöbet yerinde", function (d) { d.calistir(); d.bekle(120); var g = d.ortam.varliklar[0]._; d.olsun(Math.abs(g.z - 12.5) < 0.6, "Muhafız z 12.5 noktasında olmalı, şu an z " + g.z.toFixed(1) + "."); }, DUVARLI);
dene("Yol açıkken yürüyerek varıyor", function (d) { d.calistir(); d.bekle(20); var g = d.ortam.varliklar[0]._; d.olsun(g.z > 5 && g.z < 9, "Yol açık olduğu halde muhafız yürümedi ya da ışınlandı (z " + g.z.toFixed(1) + ")."); d.bekle(60); d.olsun(d.durum("muhafiz") === "sakin", "Muhafız vardı ama hali " + d.durum("muhafiz") + "."); }, { varliklar: [["villager_golem", 0.5, 4.5]], bloklar: [] });
```

## İsteğe süre koy
ortam: {"ad": "Oyuncu", "tetik": "sohbet", "mesaj": "!duello Ece", "taze": true, "oyuncular": [{"ad": "Ece", "x": 0.5, "z": 4.5, "yaw": 180}], "kontrol": [["soyle", "Ece", "!kabul", "Ece: !kabul"], ["sonra", 200, "10 sn geç"], ["sonra", 100, "5 sn geç"]]}
bravo: Cevap gelmeyen istek kendi kendine düştü. Geç gelen "kabul" kimseyi arenaya sokmuyor.

Bu bir düello sistemi. Sohbete `!duello Ece` yazınca Ece'nin defterine senin adın yazılır: `duello`. Ece `!kabul` derse düello başlar.

Şu an istek hiç düşmüyor. Ece yarım saat sonra `!kabul` yazsa düello yine başlar, sen o sırada maden kazıyor olsan bile. İstek **15 saniye** (300 tick) yaşasın.

15 saniye sonra Ece oyunda olmayabilir. Bu yüzden zamanlanmış işe oyuncunun kendisini değil **adını** götürüyorsun ve orada yeniden arıyorsun.

```gorev
`istek` sonunda `SURE` tick sonraya bir iş kur ve `dusur(c2, kimden, kime)` çağır. `dusur`: Ece oyundaysa ve isteği hâlâ duruyorsa isteği sil, ona haber ver, isteyene `zaman aşımına uğradı` geçen bir mesaj gönder.
```

```baslangic
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName();

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

}

function dusur(c, kimden, kime)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```adimlar
1. `istek` fonksiyonunun sonuna yaz: `c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime); });`
2. `dusur` içinde önce iki soru: Ece burada mı, istek duruyor mu? `if (!r || !r.getStates().has("duello")) return;`
3. İsteği sil: `r.getStates().reset("duello");`
4. İkisine de haber ver. İsteyen çıkmış olabilir: `if (p) p.send(...)`
5. **Çalıştır**, **10 sn geç**, **5 sn geç**, sonra **Ece: !kabul**.
```

```cozum
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName();

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime); });
}

function dusur(c, kimden, kime)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName();

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(15, function (c2) { dusur(c2, kimden, kime); });
}

function dusur(c, kimden, kime)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName();

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime); });
}

function dusur(c, kimden, kime)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```ipucu
Süre tick cinsindendir: 15 saniye × 20 = 300. `SURE` kutusu bunu tutuyor.
```

```ipucu
`dusur` üç durumda sessiz kalmalı: Ece çıktıysa (`!r`), istek kabul edildiyse ya da zaten silindiyse (`!r.getStates().has("duello")`).
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece" }] };
dene("İstek 15 saniye yaşıyor, sonra düşüyor", function (d) { d.yaz("!duello Ece"); d.bekle(280); d.soyle("Ece", "selam"); d.olsun(d.puanYazi("Ece", "duello") === "Oyuncu", "14 saniye geçti ama istek çoktan silinmiş. 300 tick beklemeli."); d.bekle(30); d.olsun(!d.puanYazi("Ece", "duello"), "15 saniye geçti, istek hâlâ Ece'nin defterinde duruyor."); d.olsun(d.gordu("zaman asimi"), "İsteyene zaman aşımı haberi gitmedi. Son mesaj: \"" + d.sonMesaj() + "\""); }, IKI);
dene("Geç gelen kabul bir şey başlatmıyor", function (d) { d.yaz("!duello Ece"); d.bekle(320); d.soyle("Ece", "!kabul"); d.olsun(!d.gordu("duello basladi"), "Süresi dolmuş isteğe gelen !kabul düelloyu başlattı."); }, IKI);
dene("Kabul edilen istek için zaman aşımı yazmıyor", function (d) { d.yaz("!duello Ece"); d.bekle(60); d.soyle("Ece", "!kabul"); d.olsun(d.gordu("duello basladi"), "Zamanında gelen !kabul düelloyu başlatmadı."); d.bekle(300); d.olsun(!d.gordu("zaman asimi"), "Düello başladığı halde sonradan zaman aşımı mesajı geldi."); }, IKI);
dene("Ece çıkarsa script durmuyor", function (d) { d.yaz("!duello Ece"); d.cikis("Ece"); d.bekle(310); d.olsun(!d.olay("hata").length, "Script hata verdi."); }, IKI);
```

## Eski iş hâlâ geliyor
ortam: {"ad": "Oyuncu", "tetik": "sohbet", "mesaj": "!duello Ece", "taze": true, "oyuncular": [{"ad": "Ece", "x": 0.5, "z": 4.5, "yaw": 180}], "kontrol": [["soyle", "Ece", "!kabul", "Ece: !kabul"], ["sonra", 200, "10 sn geç"], ["sonra", 100, "5 sn geç"]]}
bravo: Eski iş yine geldi, elindeki numaraya baktı, eskidiğini anladı ve sessizce gitti.

Şunu dene: `!duello Ece` yaz, 10 saniye geç, yeniden `!duello Ece` yaz, 5 saniye geç. İkinci istek daha beş saniyelik, ama düştü.

Neden? Sırada **iki** iş var. İlk isteğin işi 15. saniyede geldi, "istek duruyor mu" diye sordu, ikinci isteği gördü ve onu sildi. İsteği değiştirmen eski işi iptal etmedi. Mappet'te `scheduleScript` ile kurulan iş **geri alınamaz**, vakti gelince mutlaka çalışır.

Çözüm bankadaki sıra numarasıdır. Her isteğe bir numara (**jeton**) ver, işe de o numarayı götür. İş gelince sorar: "Ekrandaki numara hâlâ benimki mi?" Değilse çekilir.

```gorev
`istek` içinde Ece'nin defterindeki `duello_no` sayısını bir artır, çıkan sayıyı `dusur` fonksiyonuna götür. `dusur` defterdeki numara kendininkinden farklıysa hiçbir şey yapmadan çıksın.
```

```baslangic
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName();

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime); });
}

function dusur(c, kimden, kime)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```adimlar
1. `istek` içindeki kutulara bir satır ekle: `no = rakip.getStates().add("duello_no", 1);`. `add` toplar ve yeni sayıyı geri verir.
2. Son satırda numarayı da yolla: `dusur(c2, kimden, kime, no)`
3. `dusur` fonksiyonunun parantezine dördüncü adı ekle: `no`
4. Silmeden önce sor: `if (r.getStates().getNumber("duello_no") !== no) return;`
5. **Çalıştır**, 10 saniye geç, sohbete yeniden `!duello Ece` yaz, 5 saniye geç, **Ece: !kabul**.
```

```cozum
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName(),
        no = rakip.getStates().add("duello_no", 1);

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime, no); });
}

function dusur(c, kimden, kime, no)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;
    if (r.getStates().getNumber("duello_no") !== no) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```baska
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName(),
        no = Date.now();

    rakip.getStates().setString("duello", kimden);
    rakip.getStates().setNumber("duello_no", no);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime, no); });
}

function dusur(c, kimden, kime, no)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;
    if (r.getStates().getNumber("duello_no") !== no) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName();

    rakip.getStates().reset("duello");
    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime); });
}

function dusur(c, kimden, kime)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName(),
        no = rakip.getStates().add("duello_no", 1);

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime, no); });
}

function dusur(c, kimden, kime, no)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;
    if (r.getStates().getNumber("duello_no") === no) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}
```

```ipucu
Sayacı artırıp aynı satırda okuyabilirsin: `var no = rakip.getStates().add("duello_no", 1);`
```

```ipucu
Jeton olarak saat (`Date.now()`) de iş görür. Sayaç daha sağlamdır: aynı tickte iki istek gelirse saat ikisine de aynı sayıyı verir, sayaç vermez.
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece" }] };
dene("İkinci istek kendi süresini yaşıyor", function (d) { d.yaz("!duello Ece"); d.bekle(200); d.yaz("!duello Ece"); d.bekle(150); d.olsun(d.puanYazi("Ece", "duello") === "Oyuncu", "İkinci istek daha 7 saniyelikken düştü. Birinci isteğin zamanlanmış işi onu silmiş."); d.soyle("Ece", "!kabul"); d.olsun(d.gordu("duello basladi"), "İkinci istek dururken gelen !kabul düelloyu başlatmadı."); }, IKI);
dene("Süresi gelince yine düşüyor", function (d) { d.yaz("!duello Ece"); d.bekle(200); d.yaz("!duello Ece"); d.bekle(320); var n = d.sohbet().filter(function (m) { return /zaman asimi/.test(sade(m)); }).length; d.olsun(!d.puanYazi("Ece", "duello"), "İkinci istek 16 saniye sonra hâlâ duruyor."); d.olsun(n === 1, "Zaman aşımı mesajı bir kez gelmeliydi, " + n + " kez geldi."); }, IKI);
```

## Jeton ne işe yarar?
Zamanlanmış iş vakti gelince uyandı. Elinde 4 numaralı jeton var, defterde 5 yazıyor. Jeton ona ne söyledi?

```secenek
- [ ] İşin iptal edildiğini, artık hiç çalışmayacağını. :: İş çalışıyor zaten, bu soruyu soran o. Mappet'te kurulan işi durduran bir emir yok.
- [x] Gelen işin artık geçerli iş olmadığını. :: Doğru. Kurulduğu günden bu yana yeni bir istek açılmış. Karar işin kendisine ait: numaralar tutmuyorsa sessizce çekilir.
- [ ] Dört saniye daha beklemesi gerektiğini. :: Jeton süre değil, sıra numarasıdır. Büyüklüğünün bir anlamı yoktur, yalnızca aynı mı değil mi diye bakılır.
```

## Bütün istek
ortam: {"ad": "Oyuncu", "tetik": "sohbet", "mesaj": "!duello Ece", "taze": true, "oyuncular": [{"ad": "Ece", "x": 0.5, "z": 4.5, "yaw": 180}], "kontrol": [["soyle", "Ece", "!kabul", "Ece: !kabul"], ["sonra", 200, "10 sn geç"], ["sonra", 100, "5 sn geç"]]}
bravo: İstek açılıyor, geri alınıyor, düşüyor, kabul ediliyor. Hangi sırayla gelirse gelsin eski bir iş yenisine dokunmuyor.

Şimdi ikisini sen yaz. Yeni bir komut da var: `!vazgec Ece` isteği geri alır. Vazgeçen oyuncu hemen yeni bir istek yollayabilir. İşte jetonun asıl sınavı budur.

Kurallar:

- Ece'yi bekleyen bir istek varken ikincisi açılmaz, isteyene söylenir.
- İstek 15 saniye sonra düşer.
- Vazgeçilen isteğin süresi, sonradan açılan isteğe dokunmaz.

```gorev
`istek` ve `dusur` fonksiyonlarını yaz. İstek 15 saniye sonra düşsün, isteyene `zaman aşımına uğradı` geçen bir mesaj gitsin. Bekleyen istek varken ikincisi açılmasın, isteyene nedeni söylensin. Defterdeki adlar aynı kalsın: `duello` (isteyenin adı) ve `duello_no` (jeton).
```

```baslangic
var SURE = 300;

function istek(c, p, rakip)
{

}

function dusur(c, kimden, kime, no)
{

}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function vazgec(c, p, rakip)
{
    var d = rakip.getStates();

    if (d.getString("duello") !== p.getName()) return p.send("§cEce'ye giden bir isteğin yok");

    d.reset("duello");
    p.send("§7İsteğini geri aldın");
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi !== "!duello Ece" && yazi !== "!vazgec Ece") return;

    var rakip = c.getServer().getPlayer("Ece");

    if (!rakip) return p.send("§cEce burada değil");
    if (rakip.isSame(p)) return p.send("§cKendine istek yollayamazsın");

    if (yazi === "!vazgec Ece") vazgec(c, p, rakip);
    else istek(c, p, rakip);
}
```

```adimlar
1. `istek` başında bekleyen var mı diye bak: `if (rakip.getStates().has("duello")) return p.send("...");`
2. Jetonu artır, `duello` alanına adını yaz, ikisine de haber ver.
3. `SURE` tick sonraya `dusur(c2, kimden, kime, no)` kur.
4. `dusur` içinde sırayla sor: Ece burada mı, istek duruyor mu, jeton benimki mi? Üçü de evetse sil ve haber ver.
5. Dene: **Çalıştır**, sohbete `!vazgec Ece`, sonra `!duello Ece` yaz. 15 saniye boyunca kabul edilebilmeli.
```

```cozum
var SURE = 300;

function istek(c, p, rakip)
{
    if (rakip.getStates().has("duello")) return p.send("§cEce'yi bekleyen bir istek var");

    var kimden = p.getName(),
        kime = rakip.getName(),
        no = rakip.getStates().add("duello_no", 1);

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime, no); });
}

function dusur(c, kimden, kime, no)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;
    if (r.getStates().getNumber("duello_no") !== no) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function vazgec(c, p, rakip)
{
    var d = rakip.getStates();

    if (d.getString("duello") !== p.getName()) return p.send("§cEce'ye giden bir isteğin yok");

    d.reset("duello");
    p.send("§7İsteğini geri aldın");
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi !== "!duello Ece" && yazi !== "!vazgec Ece") return;

    var rakip = c.getServer().getPlayer("Ece");

    if (!rakip) return p.send("§cEce burada değil");
    if (rakip.isSame(p)) return p.send("§cKendine istek yollayamazsın");

    if (yazi === "!vazgec Ece") vazgec(c, p, rakip);
    else istek(c, p, rakip);
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    if (rakip.getStates().has("duello")) return p.send("§cEce'yi bekleyen bir istek var");

    var kimden = p.getName(),
        kime = rakip.getName();

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime); });
}

function dusur(c, kimden, kime)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function vazgec(c, p, rakip)
{
    var d = rakip.getStates();

    if (d.getString("duello") !== p.getName()) return p.send("§cEce'ye giden bir isteğin yok");

    d.reset("duello");
    p.send("§7İsteğini geri aldın");
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi !== "!duello Ece" && yazi !== "!vazgec Ece") return;

    var rakip = c.getServer().getPlayer("Ece");

    if (!rakip) return p.send("§cEce burada değil");
    if (rakip.isSame(p)) return p.send("§cKendine istek yollayamazsın");

    if (yazi === "!vazgec Ece") vazgec(c, p, rakip);
    else istek(c, p, rakip);
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    var kimden = p.getName(),
        kime = rakip.getName(),
        no = rakip.getStates().add("duello_no", 1);

    rakip.getStates().setString("duello", kimden);
    rakip.send("§6" + kimden + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + kime);

    c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime, no); });
}

function dusur(c, kimden, kime, no)
{
    var p = c.getServer().getPlayer(kimden),
        r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;
    if (r.getStates().getNumber("duello_no") !== no) return;

    r.getStates().reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function vazgec(c, p, rakip)
{
    var d = rakip.getStates();

    if (d.getString("duello") !== p.getName()) return p.send("§cEce'ye giden bir isteğin yok");

    d.reset("duello");
    p.send("§7İsteğini geri aldın");
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi !== "!duello Ece" && yazi !== "!vazgec Ece") return;

    var rakip = c.getServer().getPlayer("Ece");

    if (!rakip) return p.send("§cEce burada değil");
    if (rakip.isSame(p)) return p.send("§cKendine istek yollayamazsın");

    if (yazi === "!vazgec Ece") vazgec(c, p, rakip);
    else istek(c, p, rakip);
}
```

```ipucu
Önceki iki adımın kodu işine yarar. Yeni olan tek satır `istek` fonksiyonunun başındaki "bekleyen var mı" sorusu.
```

```ipucu
`vazgec` yalnızca `duello` satırını siliyor. Zamanlanmış iş sırada kalır ve 15. saniyede gelir. Onu durduran tek şey `dusur` içindeki jeton sorusudur.
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece" }] };
dene("İstek açılıyor ve kabul ediliyor", function (d) { d.yaz("!duello Ece"); d.olsun(d.puanYazi("Ece", "duello") === "Oyuncu", "Ece'nin defterindeki duello alanında isteyenin adı yazmalı, şu an " + (d.puanYazi("Ece", "duello") || "boş") + "."); d.soyle("Ece", "!kabul"); d.olsun(d.gordu("duello basladi"), "Ece kabul etti ama düello başlamadı."); }, IKI);
dene("Bekleyen varken ikinci istek açılmıyor", function (d) { d.yaz("!duello Ece"); d.bekle(100); d.temizle(); d.yaz("!duello Ece"); d.olsun(!d.gordu("istek gitti") && d.sohbet(d.kisi("Ece")).length === 0, "Bekleyen istek varken ikinci istek de Ece'ye gitti."); d.olsun(d.sohbet().length >= 1, "İkinci istek açılmadı ama isteyene nedenini söyleyen bir mesaj gitmedi."); }, IKI);
dene("Vazgeçilen isteğin süresi yenisini düşürmüyor", function (d) { d.yaz("!duello Ece"); d.bekle(200); d.yaz("!vazgec Ece"); d.yaz("!duello Ece"); d.bekle(150); d.olsun(d.puanYazi("Ece", "duello") === "Oyuncu", "Yeni istek 7 saniyelikken düştü: vazgeçilen isteğin zamanlanmış işi onu silmiş."); d.bekle(170); d.olsun(!d.puanYazi("Ece", "duello") && d.gordu("zaman asimi"), "Yeni istek kendi 15 saniyesi dolunca düşmeliydi."); }, IKI);
dene("Kabul edilen istek sonradan düşmüyor", function (d) { d.yaz("!duello Ece"); d.bekle(40); d.soyle("Ece", "!kabul"); d.temizle(); d.bekle(320); d.olsun(!d.gordu("zaman asimi") && !d.sohbet(d.kisi("Ece")).length, "Ece isteği kabul etmişti ama süre dolunca yine de düştü mesajı geldi. Bekleyen istek yoksa dusur hiçbir şey yapmadan çıkmalı."); }, IKI);
dene("Ece çıkınca hata çıkmıyor", function (d) { d.yaz("!duello Ece"); d.cikis("Ece"); d.temizle(); d.bekle(320); d.olsun(!d.gordu("zaman asimi"), "Ece oyunda yokken istek düştü mesajı yazıldı. Rakip yoksa dusur sessizce çıkmalı."); }, IKI);
dene("Reddedilen istek ilkinin süresini bozmuyor", function (d) { d.yaz("!duello Ece"); d.bekle(100); d.yaz("!duello Ece"); d.bekle(230); d.olsun(!d.puanYazi("Ece", "duello"), "İlk istek 15 saniyede düşmeliydi ama hâlâ bekliyor: reddedilen ikinci istek numarayı artırmış. Önce bekleyen var mı diye sor, numarayı sonra artır."); }, IKI);
```

## Sunucu kapanıp açılınca
ortam: {"ad": "Oyuncu", "tetik": "sohbet", "mesaj": "!duello Ece", "taze": true, "olaylar": {"player_login": "girdi"}, "oyuncular": [{"ad": "Ece", "x": 0.5, "z": 4.5, "yaw": 180}], "kontrol": [["soyle", "Ece", "!kabul", "Ece: !kabul"], ["sonra", 100, "5 sn geç"], ["kapat", 5, "Kapat aç (5 sn)"], ["kapat", 60, "Kapat aç (1 dk)"]]}
bravo: Sunucu kapandı, sıradaki işler silindi, istek yine de vaktinde düştü. Çünkü bitiş saati defterde yazıyordu.

Sunucu kapanınca `scheduleScript` ile kurulan **bütün işler kaybolur**. Defter ise kaydedilir. Sonuç kötü bir karışım: istek defterde durur, onu düşürecek iş artık yoktur. Ece ertesi gün `!kabul` yazsa düello başlar.

Demek ki süreyi yalnızca işte değil, **defterde** de tutmalısın. Biriktirilen süre değil, bitiş saati yazılır: `duello_biter`. Oyuncu sunucuya girince (**Oyuncu: giriş yaptı**) deftere bakılır ve iş yeniden kurulur. `sureKur` bunu hesaplıyor: süre geçmişse 0 tick bekler, yani istek hemen düşer.

```gorev
`istek` içinde deftere `duello_biter` adıyla bitiş saatini yaz (şimdi + `SURE` × 50 milisaniye). `girdi(c)` fonksiyonunu yaz: giren oyuncunun bekleyen isteği varsa süresini yeniden kur.
```

```baslangic
var SURE = 300;

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function girdi(c)
{
    var p = c.getSubject();

}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    var d = r.getStates(),
        kime = r.getName(),
        no = d.getNumber("duello_no"),
        kalan = Math.ceil((d.getNumber("duello_biter") - Date.now()) / 50);

    c.scheduleScript(Math.max(0, kalan), function (c2) { dusur(c2, kime, no); });
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```adimlar
1. `istek` içinde `setString` satırının altına yaz: `d.setNumber("duello_biter", Date.now() + SURE * 50);`. Bir tick 50 milisaniyedir.
2. `girdi` içine yaz: `if (p.getStates().has("duello")) sureKur(c, p);`
3. **Çalıştır**, sonra **Kapat aç (5 sn)**. İstek kalan 10 saniyesini yaşar, sonra düşer.
4. Yeniden **Çalıştır**, bu kez **Kapat aç (1 dk)**. İstek hemen düşer.
```

```cozum
var SURE = 300;

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    d.setNumber("duello_biter", Date.now() + SURE * 50);
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function girdi(c)
{
    var p = c.getSubject();

    if (p.getStates().has("duello")) sureKur(c, p);
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    var d = r.getStates(),
        kime = r.getName(),
        no = d.getNumber("duello_no"),
        kalan = Math.ceil((d.getNumber("duello_biter") - Date.now()) / 50);

    c.scheduleScript(Math.max(0, kalan), function (c2) { dusur(c2, kime, no); });
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    d.setNumber("duello_biter", Date.now() + SURE * 50);
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function girdi(c)
{
    c.getSubject().send("Hoş geldin");
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    var d = r.getStates(),
        kime = r.getName(),
        no = d.getNumber("duello_no"),
        kalan = Math.ceil((d.getNumber("duello_biter") - Date.now()) / 50);

    c.scheduleScript(Math.max(0, kalan), function (c2) { dusur(c2, kime, no); });
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```yanlis
var SURE = 300;

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    d.setNumber("duello_biter", SURE);
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function girdi(c)
{
    var p = c.getSubject();

    if (p.getStates().has("duello")) sureKur(c, p);
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    var d = r.getStates(),
        kime = r.getName(),
        no = d.getNumber("duello_no"),
        kalan = Math.ceil((d.getNumber("duello_biter") - Date.now()) / 50);

    c.scheduleScript(Math.max(0, kalan), function (c2) { dusur(c2, kime, no); });
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```ipucu
Bitiş saati bir andır, süre değil: `Date.now() + SURE * 50`
```

```ipucu
`girdi` her giren oyuncu için çalışır. İsteği olmayanda hiçbir iş kurmasın: `if (p.getStates().has("duello")) sureKur(c, p);`
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece" }], olaylar: { player_login: "girdi" } };
dene("Kısa kapanmada kalan süresini yaşıyor", function (d) { d.yaz("!duello Ece"); d.bekle(2); d.olsun(d.puanYazi("Ece", "duello") === "Oyuncu", "İstek açılır açılmaz düştü. duello_biter bir saat olmalı: şimdi + 15 saniye."); d.bekle(38); d.yenidenBaslat(5); d.bekle(100); d.olsun(d.puanYazi("Ece", "duello") === "Oyuncu", "Toplam 12 saniye geçti, istek erken düştü."); d.bekle(100); d.olsun(!d.puanYazi("Ece", "duello"), "Sunucu yeniden açıldıktan sonra istek hiç düşmedi. Eski iş kapanışta silindi, girişte yenisi kurulmalıydı."); }, IKI);
dene("Uzun kapanmada hemen düşüyor", function (d) { d.yaz("!duello Ece"); d.yenidenBaslat(60); d.bekle(5); d.soyle("Ece", "!kabul"); d.olsun(!d.gordu("duello basladi"), "Sunucu bir dakika kapalı kaldı ama eski istek hâlâ kabul edilebiliyor."); }, IKI);
dene("Çıkıp dönen oyuncuda da toparlanıyor", function (d) { d.yaz("!duello Ece"); d.cikis("Ece"); d.bekle(400); d.giris("Ece"); d.bekle(5); d.olsun(!d.puanYazi("Ece", "duello"), "Ece 20 saniye sonra döndü, süresi geçmiş istek hâlâ defterinde."); }, IKI);
```

## Zor hali: geri sayım
ortam: {"tetik": "sohbet", "mesaj": "!duello Ece", "taze": true, "olaylar": {"player_login": "girdi"}, "oyuncular": [{"ad": "Ece", "x": 0.5, "z": 4.5, "yaw": 180}], "kontrol": [["soyle", "Ece", "!kabul", "Ece: !kabul"], ["kapat", 5, "Kapat aç (5 sn)"]]}
bravo: Geri sayım ile zaman aşımı aynı döngü oldu. İki ayrı saat tutsaydın bir gün mutlaka ayrı düşerlerdi.

İki oyuncu da kalan süreyi hotbar'ın üstünde görsün. Akla gelen, zaman aşımının yanına bir de sayaç döngüsü koymaktır. O zaman ekranda 0 yazarken istek hâlâ durabilir.

Tek döngü yeter: her saniye kalan süreyi **defterdeki bitiş saatinden** hesapla. Sıfıra indiyse düşür, inmediyse yaz ve bir saniye sonra yine gel. Jeton sorusu burada da ilk satırdır.

```gorev
`say(c, kime, no)` fonksiyonunu yaz. İstek yoksa ya da jeton eskiyse dur. Kalan saniye 0 ise `dusur(c, kime, no)` çağır. Değilse Ece'nin ve isteyenin ekranına (action bar) kalan saniyeyi yaz ve bir saniye sonra kendini yeniden kur.
```

```baslangic
var SURE = 300;

function say(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

}

function girdi(c)
{
    var p = c.getSubject();

    if (p.getStates().has("duello")) sureKur(c, p);
}

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    d.setNumber("duello_biter", Date.now() + SURE * 50);
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    say(c, r.getName(), r.getStates().getNumber("duello_no"));
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```adimlar
1. Üç soruyu tek satıra koy: `if (!r || !r.getStates().has("duello") || r.getStates().getNumber("duello_no") !== no) return;`
2. Kalanı hesapla: `var kalan = Math.ceil((r.getStates().getNumber("duello_biter") - Date.now()) / 1000);`
3. Bittiyse düşür: `if (kalan <= 0) return dusur(c, kime, no);`
4. İki oyuncuya `sendActionBar` ile yaz. İsteyenin adı `duello` alanında.
5. `c.scheduleScript(19, function (c2) { say(c2, kime, no); });`. Zamanlanmış işin içinde 19, 20 tick eder.
```

```cozum
var SURE = 300;

function say(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello") || r.getStates().getNumber("duello_no") !== no) return;

    var p = c.getServer().getPlayer(r.getStates().getString("duello")),
        kalan = Math.ceil((r.getStates().getNumber("duello_biter") - Date.now()) / 1000);

    if (kalan <= 0) return dusur(c, kime, no);

    r.sendActionBar("§6Düello isteği: §f" + kalan + " sn");
    if (p) p.sendActionBar("§7Cevap bekleniyor: §f" + kalan + " sn");

    c.scheduleScript(19, function (c2) { say(c2, kime, no); });
}

function girdi(c)
{
    var p = c.getSubject();

    if (p.getStates().has("duello")) sureKur(c, p);
}

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    d.setNumber("duello_biter", Date.now() + SURE * 50);
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    say(c, r.getName(), r.getStates().getNumber("duello_no"));
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```yanlis
var SURE = 300;

function say(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello")) return;

    var p = c.getServer().getPlayer(r.getStates().getString("duello")),
        kalan = Math.ceil((r.getStates().getNumber("duello_biter") - Date.now()) / 1000);

    if (kalan <= 0) return dusur(c, kime, no);

    r.sendActionBar("§6Düello isteği: §f" + kalan + " sn");
    if (p) p.sendActionBar("§7Cevap bekleniyor: §f" + kalan + " sn");

    c.scheduleScript(19, function (c2) { say(c2, kime, no); });
}

function girdi(c)
{
    var p = c.getSubject();

    if (p.getStates().has("duello")) sureKur(c, p);
}

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    d.setNumber("duello_biter", Date.now() + SURE * 50);
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    say(c, r.getName(), r.getStates().getNumber("duello_no"));
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```yanlis
var SURE = 300;

function say(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r || !r.getStates().has("duello") || r.getStates().getNumber("duello_no") !== no) return;

    var p = c.getServer().getPlayer(r.getStates().getString("duello")),
        kalan = Math.ceil((r.getStates().getNumber("duello_biter") - Date.now()));

    if (kalan <= 0) return dusur(c, kime, no);

    r.sendActionBar("§6Düello isteği: §f" + kalan + " sn");
    if (p) p.sendActionBar("§7Cevap bekleniyor: §f" + kalan + " sn");

    c.scheduleScript(19, function (c2) { say(c2, kime, no); });
}

function girdi(c)
{
    var p = c.getSubject();

    if (p.getStates().has("duello")) sureKur(c, p);
}

function istek(c, p, rakip)
{
    var d = rakip.getStates();

    d.add("duello_no", 1);
    d.setString("duello", p.getName());
    d.setNumber("duello_biter", Date.now() + SURE * 50);
    rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");
    p.send("§7İstek gitti: §f" + rakip.getName());

    sureKur(c, rakip);
}

function kabul(c, p)
{
    var kim = p.getStates().getString("duello");

    if (!kim) return p.send("§cBekleyen bir isteğin yok");

    p.getStates().reset("duello");
    c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());
}

function main(c)
{
    var p = c.getSubject(),
        yazi = String(c.getValue("message"));

    if (yazi === "!kabul") return kabul(c, p);
    if (yazi.indexOf("!duello ") !== 0) return;

    var rakip = c.getServer().getPlayer(yazi.slice(8));

    if (!rakip) return p.send("§cO oyuncu burada değil");

    istek(c, p, rakip);
}

// ---- Hazır parçalar ----

function sureKur(c, r)
{
    say(c, r.getName(), r.getStates().getNumber("duello_no"));
}

function dusur(c, kime, no)
{
    var r = c.getServer().getPlayer(kime);

    if (!r) return;

    var d = r.getStates(),
        p = c.getServer().getPlayer(d.getString("duello"));

    if (!d.has("duello") || d.getNumber("duello_no") !== no) return;

    d.reset("duello");
    r.send("§7Düello isteği düştü");
    if (p) p.send("§7İsteğin zaman aşımına uğradı");
}
```

```ipucu
Yukarı yuvarla: 14,3 saniye kaldıysa ekranda 15 yazsın, 0 ancak süre gerçekten bitince görünsün. `Math.ceil`
```

```ipucu
İsteyen: `var p = c.getServer().getPlayer(r.getStates().getString("duello"));`. Çıkmış olabilir, yazmadan önce `if (p)` diye bak.
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece" }], olaylar: { player_login: "girdi" } };
dene("Saniye saniye geri sayıyor", function (d) { d.yaz("!duello Ece"); d.bekle(105); var l = d.aksiyon(d.kisi("Ece")).map(function (m) { return Number((duz(m).match(/\d+/) || [])[0]); }); d.olsun(l.length >= 5 && l.length <= 7, "5 saniyede ekrana " + l.length + " yazı geldi, saniyede bir beklenir."); d.olsun(l[0] === 15 && l[l.length - 1] <= 11 && l[l.length - 1] >= 9, "15'ten geriye saymalı. Ekrandaki sayılar: " + l.join(", ")); d.olsun(d.aksiyon().length >= 4, "Bekleyen oyuncu (isteyen) sayacı görmüyor."); }, IKI);
dene("Sayaç bitince istek düşüyor", function (d) { d.yaz("!duello Ece"); d.bekle(330); d.olsun(!d.puanYazi("Ece", "duello") && d.gordu("zaman asimi"), "Sayaç bitti ama istek düşmedi."); d.temizle(); d.bekle(60); d.olsun(!d.aksiyon().length, "İstek düştü ama sayaç hâlâ yazıyor."); }, IKI);
dene("Kabulden sonra susuyor, yeni istekte tek sayaç var", function (d) { d.yaz("!duello Ece"); d.bekle(45); d.soyle("Ece", "!kabul"); d.yaz("!duello Ece"); d.bekle(5); d.temizle(); d.bekle(100); var n = d.aksiyon(d.kisi("Ece")).length; d.olsun(n >= 4 && n <= 6, "5 saniyede " + n + " yazı geldi. Fazlaysa ilk isteğin sayacı da sürüyor demektir: jetonu sor."); }, IKI);
dene("Kabul edilince ya da Ece çıkınca sayaç duruyor", function (d) { d.yaz("!duello Ece"); d.bekle(25); d.soyle("Ece", "!kabul"); d.temizle(); d.bekle(60); d.olsun(!d.aksiyon().length, "Ece kabul etti ama sayaç hâlâ yazıyor. Bekleyen istek yoksa dur."); d.yaz("!duello Ece"); d.bekle(25); d.cikis("Ece"); d.temizle(); d.bekle(60); d.olsun(!d.aksiyon().length, "Ece oyundan çıktı ama sayaç hâlâ yazıyor."); }, IKI);
dene("Kabulden sonra Ece'nin ekranı da susuyor", function (d) { d.yaz("!duello Ece"); d.bekle(25); d.soyle("Ece", "!kabul"); d.temizle(); d.bekle(60); d.olsun(!d.aksiyon(d.kisi("Ece")).length, "Ece kabul etti ama kendi ekranında sayaç hâlâ yazıyor. say içinde Ece'nin defterinde duello duruyor mu diye sor."); }, IKI);
```

## Son

- Hale girerken saati yaz, her turda bak. Beklenen olay gelmezse başka bir çıkış olsun.
- Kurulan iş geri alınamaz. **Jeton** taşıyan iş, eskiyip eskimediğini kendisi sorar.
- İşler kapanışta silinir, defter kalır. Bitiş **saatini** deftere yaz, girişte işi yeniden kur.
- Haber vermen gerekmiyorsa Mappet süreyi senin yerine tutar: `getStates().setExpiry("duello", 15)` satırı 15 saniye sonra kendiliğinden siler, sunucu kapalıyken de sayar.

Düelloda iki oyuncu vardı ve hal Ece'nin defterindeydi. Ya aynı parkurda yirmi kişi koşuyorsa? Sıradaki derste tek makineyi herkese ayrı ayrı çalıştıracaksın.
