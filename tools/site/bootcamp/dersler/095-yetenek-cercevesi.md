# Yetenek çerçevesi
slug: yetenek-cercevesi
seviye: zor
bolum: Yetenek sistemi
sure: 15
simge: enchanted_book
ozet: Bekleme, enerji, hata ve gösterge tek kapıda. Yeni yetenek eklemek bir tablo satırı.
hedef: Bütün yetenekleri tek tabloda toplayacak, ortak kuralları tek kapıya yazacak ve yeni yeteneği tek kayıtla ekleyeceksin.

Bir lunaparkta her oyuncağın başında ayrı kural olsaydı, bilet fiyatı değişince on görevliye tek tek anlatman gerekirdi. Onun yerine girişte **tek gişe** vardır: bileti bakar, parayı alır, içeri salar. Oyuncak yalnız dönmeyi bilir.

Geçen dersin sonunda yeteneğine bir animasyon verdin. Şimdi dört beş yeteneğin olacak. Bu derste onlara bir gişe kuruyorsun.

## Hangisi gişenin işi?
bravo: Gişenin listesi her yetenekte aynı, yeteneğin listesi yalnız ona ait. Çizgi tam buradan geçiyor.

Tuş dersindeki üç yeteneği hatırla. Her biri `if (!hazir(...)) return;` ile başlıyordu. Enerji eklesen üçüne de eklemen gerekirdi. Beşinci yetenekte birini unutursun: **biri düzelir, dördü bozuk kalır.**

```gorev
Her satırı doğru kutuya koy: bütün yeteneklerde aynı olan gişeye, yalnız birine ait olan yeteneğe.
```

```tasi
- Bekleme süresi doldu mu? => Gişe :: Soru her yetenekte aynı, yalnız saniyesi farklı. Saniye tabloda durur.
- Enerjisi yetiyor mu? => Gişe :: Bedel tabloda, hesap gişede.
- Oyuncu sersemlemiş mi? => Gişe :: Sersemken hiçbir yetenek çalışmaz. Yarın "susturulma" eklersen yine tek yere yazarsın.
- Hata çıkarsa bedeli geri ver => Gişe :: Parayı alan gişe, geri veren de gişe.
- Baktığı yöne fırlat => Yetenek :: Bunu yalnız atılma yapar.
- Canını 6 artır => Yetenek :: Bunu yalnız şifa yapar.
```

## Gişeyi kur
ortam: {"dunya": "nobet", "gorus": 1, "kip": 0, "can": 4, "defterGoster": true, "defter": {"enerji": 100}, "tuslar": [{"tus": "R", "fonksiyon": "rTusu"}, {"tus": "K", "fonksiyon": "kTusu"}, {"tus": "H", "fonksiyon": "hTusu"}], "kontrol": [["tus", "R", "Atıl"], ["tus", "K", "Kalkan"], ["tus", "H", "Şifa"], ["fonk", "sersemle", "Sersemle"]]}
bravo: Üç yetenek, tek gişe. Bir kuralı değiştirmek istersen bakacağın tek fonksiyon var.

Üstteki tablo her yeteneğin **sayılarını** tutuyor: kaç saniye bekler, kaç enerji ister, hangi fonksiyonu çalıştırır. `is: atil` yazarken parantez yok, çünkü fonksiyonu çağırmıyor, tabloya koyuyorsun.

`kullan(c, p, ad)` gişe olacak. Sıra önemli: önce **bütün sorular**, sonra ödeme, en son iş. Saati enerjiye bakmadan yazarsan enerjisi yetmeyen oyuncu bir de boşuna bekler.

```gorev
`kullan` fonksiyonunu tamamla. Sersemse (defterinde `sersem` satırı varsa), bekliyorsa ya da enerjisi yetmiyorsa neden olmadığını yaz ve çık. Hiçbiri değilse saati yaz, enerjiyi düş, yeteneği çalıştır.
```

```baslangic
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    y.is(c, p);
}

// ---- Hazır parçalar ----

function main(c)
{
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aEnerjin 100. §7R, K ve H tuşlarına bas.");
}

function rTusu(c)
{
    kullan(c, c.getSubject(), "atil");
}

function kTusu(c)
{
    kullan(c, c.getSubject(), "kalkan");
}

function hTusu(c)
{
    kullan(c, c.getSubject(), "sifa");
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function sersemle(c)
{
    var d = c.getSubject().getStates();

    d.setNumber("sersem", 1);
    d.setExpiry("sersem", 3);
    c.send("§63 saniye sersemsin");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```adimlar
1. Kalanı hesapla: `kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000`
2. Üç soruyu alt alta yaz: `d.has("sersem")`, `kalan > 0`, `d.getNumber("enerji") < y.enerji`. Her biri `return p.sendActionBar("§c...");` ile çıksın.
3. Saati yaz: `d.setNumber("son_" + ad, Date.now());`
4. Enerjiyi düş: `d.add("enerji", -y.enerji);` En son `y.is(c, p);`
5. Tuşlara bas, defterdeki enerjiyi izle. Bitince **Çalıştır** yeniden 100 yapar.
```

```cozum
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    y.is(c, p);
}

// ---- Hazır parçalar ----

function main(c)
{
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aEnerjin 100. §7R, K ve H tuşlarına bas.");
}

function rTusu(c)
{
    kullan(c, c.getSubject(), "atil");
}

function kTusu(c)
{
    kullan(c, c.getSubject(), "kalkan");
}

function hTusu(c)
{
    kullan(c, c.getSubject(), "sifa");
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function sersemle(c)
{
    var d = c.getSubject().getStates();

    d.setNumber("sersem", 1);
    d.setExpiry("sersem", 3);
    c.send("§63 saniye sersemsin");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    d.setNumber("son_" + ad, Date.now());

    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.add("enerji", -y.enerji);
    y.is(c, p);
}

// ---- Hazır parçalar ----

function main(c)
{
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aEnerjin 100. §7R, K ve H tuşlarına bas.");
}

function rTusu(c)
{
    kullan(c, c.getSubject(), "atil");
}

function kTusu(c)
{
    kullan(c, c.getSubject(), "kalkan");
}

function hTusu(c)
{
    kullan(c, c.getSubject(), "sifa");
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function sersemle(c)
{
    var d = c.getSubject().getStates();

    d.setNumber("sersem", 1);
    d.setExpiry("sersem", 3);
    c.send("§63 saniye sersemsin");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    y.is(c, p);
}

// ---- Hazır parçalar ----

function main(c)
{
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aEnerjin 100. §7R, K ve H tuşlarına bas.");
}

function rTusu(c)
{
    kullan(c, c.getSubject(), "atil");
}

function kTusu(c)
{
    kullan(c, c.getSubject(), "kalkan");
}

function hTusu(c)
{
    kullan(c, c.getSubject(), "sifa");
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function sersemle(c)
{
    var d = c.getSubject().getStates();

    d.setNumber("sersem", 1);
    d.setExpiry("sersem", 3);
    c.send("§63 saniye sersemsin");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```ipucu
Bekleyen süre her yetenek için ayrı satırda durur: `son_atil`, `son_kalkan`, `son_sifa`. Adı `"son_" + ad` ile kurarsın.
```

```ipucu
`return p.sendActionBar(...)` iki iş yapar: nedenini yazar ve fonksiyondan çıkar.
```

```denetim
var ORT = { defter: { enerji: 100 }, can: 4, tuslar: [{ tus: "R", fonksiyon: "rTusu" }, { tus: "K", fonksiyon: "kTusu" }, { tus: "H", fonksiyon: "hTusu" }] };
function yaz(d, ad, n) { d.oyuncu.getStates().setNumber(ad, n); }
dene("Yetenek çalışıyor, bedeli düşüyor", function (d) { d.tus("H", 2); d.olsun(d.ben.can === 10, "Şifa çalışınca can 4'ten 10'a çıkmalı, şu an " + d.ben.can + "."); d.olsun(d.puan("enerji") === 70, "Şifa 30 enerji ister. 100'den 70 kalmalı, defterde " + d.puan("enerji") + " var."); }, ORT);
dene("Beklerken çalışmıyor", function (d) { d.tus("H", 2); d.bekle(10); d.tus("H", 2); d.olsun(d.ben.can === 10 && d.puan("enerji") === 70, "Şifaya yarım saniye arayla iki kez basıldı. İkincisi de çalıştı: can " + d.ben.can + ", enerji " + d.puan("enerji") + "."); d.bekle(110); d.tus("H", 2); d.olsun(d.ben.can === 16, "5 saniye geçti ama şifa yeniden çalışmadı."); }, ORT);
dene("Enerji yetmezse bekleme de başlamıyor", function (d) { yaz(d, "enerji", 10); d.tus("H", 2); d.olsun(d.ben.can === 4 && d.puan("enerji") === 10, "Enerji 10'du, şifa 30 ister ama yetenek çalıştı."); yaz(d, "enerji", 100); d.tus("H", 2); d.olsun(d.ben.can === 10, "Enerjisi yetmeyen deneme saati yazdı. Enerji dolunca da beklemek zorunda kaldı."); }, ORT);
dene("Sersemken hiçbiri çalışmıyor", function (d) { d.calistir("sersemle"); d.tus("H", 2); d.tus("K", 2); d.olsun(d.ben.can === 4 && !d.puan("kalkan"), "Oyuncu sersemken yetenek çalıştı. Sorulardan biri d.has(\"sersem\") olmalı."); }, ORT);
dene("Her yeteneğin saati ayrı", function (d) { d.tus("H", 2); d.bekle(2); d.tus("K", 2); d.olsun(d.puan("kalkan"), "Şifadan hemen sonra kalkana basıldı, kalkan çalışmadı. Bekleme her yetenek için ayrı sayılmalı: satırın adı \"son_\" + ad olsun."); }, ORT);
```

## Bütün tuşlar tek fonksiyona
ortam: {"dunya": "nobet", "gorus": 1, "kip": 0, "can": 4, "defterGoster": true, "tuslar": [], "kontrol": [["tus", "R", "Atıl"], ["tus", "K", "Kalkan"], ["tus", "H", "Şifa"], ["tusDurum"]]}
bravo: Üç fonksiyon silindi, yerine bir tane geldi. Tabloya eklenen yetenek kendi tuşunu da getiriyor.

Geçen adımda `rTusu`, `kTusu`, `hTusu` diye üç küçük fonksiyon vardı. Yeni yetenek bir dördüncüsünü isterdi. Oysa tetikleyici hangi tuşa basıldığını da söyler: `c.getValue("key")` tuşun kodudur. R için 19.

Tuş kodu artık tabloda. `kur(c)` tuş dersindeki kurulumun aynısı, yalnız listeyi bu tablodan okuyor ve her tuşu `tus` fonksiyonuna bağlıyor.

```gorev
`tus(c)` yaz: tabloda kodu basılan tuşa eşit olan yeteneği bul, `kullan` ile çalıştır.
```

```baslangic
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function tus(c)
{
    var kod = c.getValue("key");

}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    y.is(c, p);
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```adimlar
1. Tabloyu gez: `for (var ad in TABLO)`. `ad` sırayla "atil", "kalkan", "sifa" olur.
2. İçinde karşılaştır: `if (TABLO[ad].kod === kod)`
3. Eşitse çalıştır ve çık: `return kullan(c, c.getSubject(), ad);`
4. **Çalıştır**, sonra üç tuşa da bas.
```

```cozum
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    y.is(c, p);
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```baska
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function tus(c)
{
    var kod = c.getValue("key"),
        ad = Object.keys(TABLO).filter(function (x) { return TABLO[x].kod === kod; })[0];

    if (ad) kullan(c, c.getSubject(), ad);
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    y.is(c, p);
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        return kullan(c, c.getSubject(), ad);
    }
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    y.is(c, p);
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].tus === kod) return kullan(c, c.getSubject(), ad);
    }
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    y.is(c, p);
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```ipucu
`tus: "R"` yalnız ekranda göstermek için. Mappet harf değil sayı yollar, `kod` ile karşılaştır.
```

```denetim
var ORT = { tuslar: [], can: 4 };
dene("Üç tuş üç ayrı iş yapıyor", function (d) { d.calistir(); d.tus("H", 2); d.olsun(d.ben.can === 10, "H'ye basıldı, can 4'ten 10'a çıkmalıydı, şu an " + d.ben.can + "."); d.olsun(!d.puan("kalkan"), "H'ye basınca kalkan da açıldı."); d.tus("K", 2); d.olsun(d.puan("kalkan") === 3, "K'ye basıldı ama kalkan açılmadı."); var z = d.ben.z; d.tus("R", 2); d.bekle(15); d.olsun(d.ben.z - z > 2, "R'ye basıldı ama atılmadın."); }, ORT);
dene("H'ye basınca yalnız şifa parası", function (d) { d.calistir(); d.tus("H", 2); d.olsun(d.puan("enerji") === 70, "Şifa 30 enerji ister, 100'den " + d.puan("enerji") + " kaldı."); }, ORT);
dene("Tabloya eklenen kendiliğinden çalışıyor", function (d) { d.al("TABLO").dene = { kod: 34, tus: "G", bekleme: 1, enerji: 5, is: function (c, p) { p.getStates().setNumber("dene", 1); } }; d.calistir(); d.tus("G", 2); d.olsun(d.puan("dene") === 1, "Tabloya G tuşuyla dördüncü bir yetenek eklendi ama çalışmadı. Ad ya da tuş elle yazılmış olabilir."); }, ORT);
```

## Yetenek bozulursa
ortam: {"dunya": "nobet", "kip": 0, "taze": true, "gercekHasar": true, "hasarSayisi": true, "tuslar": [], "varliklar": [["zombie", 0.5, 8.5, {"can": 60, "yaw": 180}]], "kontrol": [["tus", "J", "Şimşek"], ["tus", "H", "Şifa"], ["bak", 0, -40, "Göğe bak"], ["bak", 0, 5, "Zombiye bak"]], "defterGoster": true}
bravo: Bozuk ya da boşa giden yetenek kimsenin enerjisini yemiyor. Hatayı oyuncu değil, günlük taşıyor.

Yeni bir yetenek geldi: **şimşek** (J). Baktığın varlığa vurur. Göğe bakarken bas: hiçbir varlık yoktur, `getEntity()` boş (`null`) döner, `hedef.damage(8)` patlar. Ama gişe parayı çoktan almıştı: enerjin gitti, beklemen başladı, şimşek yok.

Şimşeği düzeltebilirsin ama yarın bir başkası bozulur. Gişe kendini korusun. İki kötü son var:

- Yetenek **patlar**: `try` ve `catch` ile yakala, günlüğe adıyla yaz.
- Yetenek "olmadı" der: `return false`. Canı dolu oyuncuda şifa böyle yapıyor.

İkisinde de bedel **geri verilir**.

```gorev
`calistir(c, p, ad)` yetenek düzgün çalıştıysa `true`, patladıysa ya da `false` döndürdüyse `false` versin. Patlarsa günlüğe yeteneğin adını yazsın. `kullan` içinde, olmadıysa beklemeyi sil ve enerjiyi geri ver.
```

```baslangic
var TABLO = {
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa },
    simsek: { kod: 36, tus: "J", bekleme: 4,  enerji: 25, is: simsek }
};

function calistir(c, p, ad)
{
    TABLO[ad].is(c, p);

    return true;
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    // buraya geri verme
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function simsek(c, p)
{
    var hedef = p.rayTrace(12).getEntity();

    hedef.damage(8);
    toz(c, hedef, "fireworksSpark", "minecraft:entity.generic.explode");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```adimlar
1. `calistir` içini `try { ... } catch (e) { ... }` yap.
2. `try` içinde: `return TABLO[ad].is(c, p) !== false;`. Hiçbir şey döndürmeyen yetenek `undefined` verir, o da "oldu" sayılır.
3. `catch` içinde: `mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");` ve `return false;`
4. `kullan` sonunda geri ver: `d.reset("son_" + ad);` ve `d.add("enerji", y.enerji);`
5. **Çalıştır**. Göğe bakıp J'ye bas, sonra zombiye bakıp yeniden bas.
```

```cozum
var TABLO = {
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa },
    simsek: { kod: 36, tus: "J", bekleme: 4,  enerji: 25, is: simsek }
};

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function simsek(c, p)
{
    var hedef = p.rayTrace(12).getEntity();

    hedef.damage(8);
    toz(c, hedef, "fireworksSpark", "minecraft:entity.generic.explode");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa },
    simsek: { kod: 36, tus: "J", bekleme: 4,  enerji: 25, is: simsek }
};

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return true;
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function simsek(c, p)
{
    var hedef = p.rayTrace(12).getEntity();

    hedef.damage(8);
    toz(c, hedef, "fireworksSpark", "minecraft:entity.generic.explode");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa },
    simsek: { kod: 36, tus: "J", bekleme: 4,  enerji: 25, is: simsek }
};

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        return false;
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function simsek(c, p)
{
    var hedef = p.rayTrace(12).getEntity();

    hedef.damage(8);
    toz(c, hedef, "fireworksSpark", "minecraft:entity.generic.explode");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa },
    simsek: { kod: 36, tus: "J", bekleme: 4,  enerji: 25, is: simsek }
};

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p);
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates(),
        kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    c.getSubject().getStates().setNumber("enerji", 100);
    c.send("§aTuşlar kuruldu, enerjin 100.");
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function simsek(c, p)
{
    var hedef = p.rayTrace(12).getEntity();

    hedef.damage(8);
    toz(c, hedef, "fireworksSpark", "minecraft:entity.generic.explode");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```ipucu
`return TABLO[ad].is(c, p);` yazarsan başarılı şimşek de geri ödenir. O hiçbir şey döndürmüyor, `undefined` ise `if` içinde "hayır" demektir.
```

```denetim
var ORT = { taze: true, gercekHasar: true, kip: 0, tuslar: [], varliklar: [["zombie", 0.5, 8.5, { can: 60, yaw: 180 }]] };
dene("Vuran şimşeğin bedeli alınıyor", function (d) { d.calistir(); d.tus("J", 2); var z = d.ortam.varliklar[0]._; d.olsun(z.can === 52, "Zombiye bakarken J'ye basıldı. Canı 60'tan 52'ye inmeli, şu an " + z.can + "."); d.olsun(d.puan("enerji") === 75, "Şimşek vurdu, 25 enerji düşmeliydi. 100'den " + d.puan("enerji") + " kaldı."); }, ORT);
dene("Patlayan yetenek bedeli geri veriyor", function (d) { d.ben.pitch = -60; d.calistir(); d.tus("J", 2); d.olsun(d.puan("enerji") === 100, "Şimşek boşluğa gitti ama enerji " + d.puan("enerji") + " kaldı. 100'e dönmeli."); d.olsun(!d.puan("son_simsek"), "Enerji geri geldi ama bekleme silinmedi: son_simsek hâlâ defterde."); }, ORT);
dene("Hata günlükte adıyla duruyor", function (d) { d.ben.pitch = -60; d.calistir(); d.tus("J", 2); d.olsun(d.kayit("error").some(function (s) { return s.indexOf("simsek") >= 0; }), "Yetenek patladı ama günlükte adı yok. Yutulan hatayı kimse bulamaz."); }, ORT);
dene("\"Olmadı\" diyen de geri ödeniyor", function (d) { d.calistir(); d.tus("H", 2); d.olsun(d.puan("enerji") === 100, "Canın doluydu, şifa false döndürdü ama 30 enerji gitti."); }, ORT);
```

## Tek gösterge
ortam: {"dunya": "nobet", "gorus": 1, "kip": 0, "can": 4, "taze": true, "tuslar": [], "defter": {"enerji": 90}, "kontrol": [["tus", "R", "Atıl"], ["tus", "K", "Kalkan"], ["tus", "H", "Şifa"]]}
bravo: Yeşil hazır, gri bekliyor, kırmızı enerjin yetmiyor. Üç yeteneği tek döngü çiziyor.

Oyuncu hangi yeteneğin hazır olduğunu basmadan görmeli. Hızlı çubuğun üstündeki yazı buna çok uygun ama **tek satırdır**: her yetenek kendi yazısını yollarsa birbirini siler. Bu yüzden tek fonksiyon hepsini bir satırda yazar.

Döngü hazır: yarım saniyede bir enerjiyi 1 artırıyor ve `gosterge(p)` çağırıyor. Jetonu da var, iki kez başlatınca ikiye katlanmıyor. Oyuncu çıkınca kendi durur.

```gorev
`gosterge(p)` tabloyu gezsin ve her yetenek için tuşunu yazsın: bekliyorsa gri ve yanında yukarı yuvarlanmış kalan saniye (`§7K 10`), enerji yetmiyorsa kırmızı (`§cK`), hazırsa yeşil (`§aK`). Sonda enerji dursun.
```

```baslangic
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```adimlar
1. `for (var ad in TABLO)` ile gez, kalanı al: `kalan = kalanSure(p, ad);`
2. `kalan > 0` ise: `yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";`
3. Değilse rengi seç: `(enerji < y.enerji ? "§c" : "§a") + y.tus + "  "`
4. **Çalıştır**, sonra sırayla H, K ve R'ye bas. Yazının renklerini izle.
```

```cozum
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += "§a" + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }
};

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) p.sendActionBar("§7" + y.tus + " " + Math.ceil(kalan));
        else p.sendActionBar((enerji < y.enerji ? "§c" : "§a") + y.tus + " §bEnerji " + enerji);
    }
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```ipucu
`yazi = ...` yazarsan her tur öncekini siler. Uzatmak için `yazi += ...` kullan.
```

```denetim
var ORT = { defter: { enerji: 90 }, can: 4, taze: true, tuslar: [] };
function son(d) { var l = d.aksiyon(); return l.length ? l[l.length - 1] : ""; }
function tamam(d, parca, ne) { d.olsun(son(d).indexOf(parca) >= 0, ne + " Son yazı: \"" + son(d) + "\""); }
dene("Hazır olanlar yeşil", function (d) { d.calistir(); tamam(d, "§aR", "R hazır, yazıda yeşil (§aR) olmalı."); tamam(d, "§aK", "K hazır, aynı yazıda yeşil (§aK) olmalı."); tamam(d, "§aH", "H hazır, aynı yazıda yeşil (§aH) olmalı."); }, ORT);
dene("Bekleyen gri ve sayıyor", function (d) { d.calistir(); d.tus("K", 2); d.bekle(12); tamam(d, "§7K 10", "K'ye az önce basıldı, gri ve kalan saniyesiyle (§7K 10) görünmeli."); d.bekle(60); tamam(d, "§7K 7", "Üç saniye daha geçti, §7K 7 görünmeli."); }, ORT);
dene("Enerjisi yetmeyen kırmızı", function (d) { d.calistir(); d.oyuncu.getStates().setNumber("enerji", 25); d.bekle(12); tamam(d, "§cK", "Enerji 26, kalkan 40 ister: K kırmızı (§cK) olmalı."); tamam(d, "§aR", "Atılma 20 ister, enerji 26: R yeşil kalmalı."); }, ORT);
dene("Yeni yetenek kendiliğinden görünüyor", function (d) { d.al("TABLO").dene = { kod: 34, tus: "G", bekleme: 1, enerji: 5, is: function () { } }; d.calistir(); tamam(d, "§aG", "Tabloya G tuşuyla bir yetenek eklendi ama göstergede yok."); }, ORT);
dene("Her yetenek bir kez yazılıyor", function (d) { d.calistir(); d.tus("K", 2); d.bekle(12); d.olsun(son(d).split("K").length === 2, "K bekliyor ama aynı yazıda bir kez daha geçiyor: \"" + son(d) + "\". Bekliyorsa yalnız gri yazılsın, renkleri else ile ayır."); }, ORT);
```

## Beşinci yetenek
Bir hafta sonra arkadaşın "ışınlanma da olsun" dedi. Çerçeven hazır. Kaç yere dokunursun?

```secenek
- [ ] Dört yere: gişe, tuş kurulumu, tuş fonksiyonu ve gösterge. :: Dördü de listeyi tablodan okuyor. Hiçbirinde yetenek adı geçmiyor.
- [x] Yalnız tabloya: bir kayıt ve onun çalıştırdığı fonksiyon. :: Doğru. Bekleme, enerji, tuş, gösterge ve hata koruması kendiliğinden gelir.
- [ ] Hiçbir yere, `kullan` her adı tanır. :: `kullan` yalnız tabloda olanı bulur. Kayıt yoksa `TABLO[ad]` boştur.
```

## Çerçeveye iki yetenek ekle
ortam: {"dunya": "nobet", "gorus": 1, "kip": 0, "can": 4, "taze": true, "gercekHasar": true, "tuslar": [], "varliklar": [["zombie", 0.5, 3.6, {"yaw": 180}], ["zombie", 2.6, 2.6, {"yaw": 90}], ["zombie", -1.8, 3.4, {"yaw": 230}]], "kontrol": [["tus", "R", "Atıl"], ["tus", "K", "Kalkan"], ["tus", "H", "Şifa"], ["tus", "J", "İt"]]}
bravo: İki kayıt, iki kısa fonksiyon. Beklemeyi, enerjiyi ve göstergeyi bir satır bile yazmadan aldın.

Çerçeve tamam: gişe, tuşlar, hata koruması ve gösterge aşağıda hazır. Tabloda yalnız atılma ve kalkan var. Sen iki kayıt ekleyeceksin.

- `sifa`: tuşu **H** (35), 8 saniye bekler, 30 enerji ister. Canı 6 artırır, can doluysa `return false` der.
- `it`: tuşu **J** (36), 5 saniye bekler, 40 enerji ister. 4 blok içindeki varlıkları senden uzağa iter.

Fonksiyonların içine bekleme ya da enerji **yazma**. Yazarsan gişeyle kavga eder: gişe saati az önce yazdı, içerideki kontrol de "daha yeni kullandın" der ve yetenek hiç çalışmaz.

```gorev
Tabloya iki kayıt ekle, iki fonksiyonu yaz.

- `sifa`: tuşu **H** (35), bekleme 8 saniye, enerji 30. Canı 6 artırsın, can doluysa `return false` desin.
- `it`: tuşu **J** (36), bekleme 5 saniye, enerji 40. 4 blok içindeki varlıkları senden uzağa itsin.
```

```baslangic
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan }
};

function sifa(c, p)
{

}

function it(c, p)
{

}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```adimlar
1. Kayıtları ekle: `sifa: { kod: 35, tus: "H", bekleme: 8, enerji: 30, is: sifa },`. `it` için de aynısını yap. Kayıtların arasına virgül koy.
2. `sifa`: `if (p.getHp() >= p.getMaxHp()) return false;` sonra `p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));`
3. `it`: `c.getWorld().getEntities(k.x, k.y, k.z, 4)` listesini gez, `v.isSame(p)` olanı geç.
4. Uzağa itmek için farkı uzaklığa böl: `v.setMotion((n.x - k.x) / u, 0.4, (n.z - k.z) / u);`
5. **Çalıştır**, H ve J'ye bas.
```

```cozum
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 8,  enerji: 30, is: sifa },
    it:     { kod: 36, tus: "J", bekleme: 5,  enerji: 40, is: it }
};

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function it(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i),
            n = v.getPosition(),
            u = Math.max(0.5, Math.sqrt((n.x - k.x) * (n.x - k.x) + (n.z - k.z) * (n.z - k.z)));

        if (!v.isSame(p)) v.setMotion((n.x - k.x) / u, 0.4, (n.z - k.z) / u);
    }

    toz(c, p, "explode", "minecraft:entity.generic.explode");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```baska
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 8,  enerji: 30, is: sifa },
    it:     { kod: 36, tus: "J", bekleme: 5,  enerji: 40, is: it }
};

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function it(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i),
            n = v.getPosition();

        if (v.isSame(p)) continue;

        v.setMotion(n.x > k.x ? 0.8 : -0.8, 0.4, n.z > k.z ? 0.8 : -0.8);
    }
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 8,  enerji: 30, is: sifa },
    it:     { kod: 36, tus: "J", bekleme: 5,  enerji: 40, is: it }
};

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp() || kalanSure(p, "sifa") > 0) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function it(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i),
            n = v.getPosition(),
            u = Math.max(0.5, Math.sqrt((n.x - k.x) * (n.x - k.x) + (n.z - k.z) * (n.z - k.z)));

        if (!v.isSame(p)) v.setMotion((n.x - k.x) / u, 0.4, (n.z - k.z) / u);
    }

    toz(c, p, "explode", "minecraft:entity.generic.explode");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 8, is: sifa },
    it:     { kod: 36, tus: "J", bekleme: 5,  enerji: 40, is: it }
};

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function it(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i),
            n = v.getPosition(),
            u = Math.max(0.5, Math.sqrt((n.x - k.x) * (n.x - k.x) + (n.z - k.z) * (n.z - k.z)));

        if (!v.isSame(p)) v.setMotion((n.x - k.x) / u, 0.4, (n.z - k.z) / u);
    }

    toz(c, p, "explode", "minecraft:entity.generic.explode");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil },
    kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan },
    sifa:   { kod: 35, tus: "H", bekleme: 8,  enerji: 30, is: sifa },
    it:     { kod: 36, tus: "J", bekleme: 5,  enerji: 40, is: it }
};

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function it(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i),
            n = v.getPosition(),
            u = Math.max(0.5, Math.sqrt((n.x - k.x) * (n.x - k.x) + (n.z - k.z) * (n.z - k.z)));

        v.setMotion((n.x - k.x) / u, 0.4, (n.z - k.z) / u);
    }

    toz(c, p, "explode", "minecraft:entity.generic.explode");
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return TABLO[ad].bekleme - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var y = TABLO[ad],
        d = p.getStates();

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -y.enerji);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", y.enerji);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook();

    p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function kalkan(c, p)
{
    p.getStates().setNumber("kalkan", 3);
    toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```ipucu
Kayıtta `enerji` yazmayı unutursan hesap "sayı değil" (`NaN`) olur ve oyuncunun enerjisi bir daha düzelmez. Her kayıtta beş alan da dursun.
```

```ipucu
`getEntities` seni de verir. Kendini geçmezsen itme seni havaya kaldırır.
```

```denetim
var ORT = { can: 4, kip: 0, taze: true, gercekHasar: true, tuslar: [], varliklar: [["zombie", 0.5, 3.6, { yaw: 180 }], ["zombie", 2.6, 2.6, { yaw: 90 }], ["zombie", -1.8, 3.4, { yaw: 230 }]] };
function uzak(d, v) { return Math.sqrt((v.x - d.ben.x) * (v.x - d.ben.x) + (v.z - d.ben.z) * (v.z - d.ben.z)); }
dene("Şifa çalışıyor, bedeli 30", function (d) { d.calistir(); d.tus("H", 2); d.olsun(d.ben.can === 10, "H'ye basılınca can 4'ten 10'a çıkmalı, şu an " + d.ben.can + "."); d.olsun(Math.abs(d.puan("enerji") - 70) <= 2, "Şifa 30 enerji ister. 100'den 70 kalmalı, defterde " + d.puan("enerji") + " var."); }, ORT);
dene("Can doluysa bedel yok", function (d) { d.ben.can = 20; d.calistir(); d.tus("H", 2); d.olsun(d.puan("enerji") >= 100, "Canın doluydu ama enerji " + d.puan("enerji") + " kaldı. sifa bu durumda false döndürmeli."); }, ORT);
dene("İt herkesi senden uzaklaştırıyor", function (d) { d.calistir(); var l = d.ortam.varliklar.map(function (v) { return v._; }), once = l.map(function (v) { return uzak(d, v); }), y = d.ben.y; d.tus("J", 1); d.bekle(3); d.olsun(Math.abs(d.ben.y - y) < 0.1, "İtme seni de havaya kaldırdı."); d.bekle(12); l.forEach(function (v, i) { d.olsun(uzak(d, v) > once[i] + 1, (i + 1) + ". zombi " + once[i].toFixed(1) + " blok uzaktaydı, şimdi " + uzak(d, v).toFixed(1) + ". Senden uzaklaşmalıydı."); }); }, ORT);
dene("İt 5 saniye, şifa 8 saniye bekliyor", function (d) { d.calistir(); d.tus("J", 1); d.tus("H", 1); d.bekle(112); d.ben.can = 4; d.oyuncu.getStates().setNumber("enerji", 100); d.tus("H", 1); d.olsun(d.ben.can === 4, "Şifa 8 saniye beklemeliydi, 5,5 saniyede yeniden çalıştı."); d.tus("J", 1); d.olsun(d.puan("enerji") < 65, "İt 5 saniyede dolmalıydı, 5,5 saniyede hâlâ bekliyor."); }, ORT);
dene("Her yönde aynı güçle itiyor", function (d) {
  d.ben.x = 10.5; d.ben.z = -9.5; d.calistir();
  var l = d.ortam.varliklar.map(function (v) { return v._; }); [[3, 2], [2, -3], [-2, 2]].forEach(function (k, i) { l[i].x = 10.5 + k[0]; l[i].z = -9.5 + k[1]; });
  d.tus("J", 1); d.bekle(3);
  [[3, 2], [2, -3], [-2, 2]].forEach(function (k, i) { var x = l[i].x - 10.5 - k[0], z = l[i].z + 9.5 - k[1], u = Math.sqrt(k[0] * k[0] + k[1] * k[1]), n = Math.sqrt(x * x + z * z); d.olsun(n > 0.5 && n < 5 && (x * k[0] + z * k[1]) / u / n > 0.9, "Senden (" + k.join(", ") + ") blok uzakta duran zombi (" + x.toFixed(1) + ", " + z.toFixed(1) + ") kadar savruldu. Yön, zombinin yeri eksi senin yerin; x ve z'nin ikisi de uzaklığa bölünmeli."); });
}, ORT);
dene("Uzaktakine dokunmuyor", function (d) { d.calistir(); var v = d.ortam.varliklar[0]._; v.x = 0.5; v.z = 8.5; d.tus("J", 1); d.bekle(5); d.olsun(Math.abs(v.z - 8.5) < 0.3 && Math.abs(v.x - 0.5) < 0.3, "Sekiz blok ötedeki zombi de savruldu. Yalnız 4 blok içindekileri it."); }, ORT);
```

## Zor hali: seviyeli yetenek
ortam: {"dunya": "nobet", "gorus": 1, "kip": 0, "can": 4, "taze": true, "defterGoster": true, "tuslar": [], "kontrol": [["tus", "R", "Atıl"], ["tus", "H", "Şifa"], ["fonk", "seviyeAtlat", "Seviye atlat"]]}
bravo: Seviye yalnız tek fonksiyonda okunuyor. Dördüncü seviyeyi eklemek listeye bir sayı yazmak demek.

Seviye arttıkça şifa daha çok iyileştirsin, daha az enerji istesin. Bunu `if (seviye === 2)` diye yazmaya başlarsan her yetenekte altı `if` olur. Onun yerine tablodaki sayı bir **liste** olabilsin: `guc: [4, 6, 10]` birinci, ikinci ve üçüncü seviyenin gücüdür.

Seviye oyuncunun defterinde `seviye_sifa` gibi satırlarda. Hiç yoksa oyuncu birinci seviyededir. Gişe, gösterge ve yetenekler sayıyı artık doğrudan tablodan değil, `deger(p, ad, alan)` ile alıyor.

```gorev
`deger(p, ad, alan)` yaz. Tablodaki şey liste değilse aynen versin. Listeyse oyuncunun seviyesine (defterinde `seviye_` + yetenek adı, yoksa 1) düşen sayıyı versin, seviye listeden uzunsa **son** sayıda kalsın.
```

```baslangic
var TABLO = {
    atil: { kod: 19, tus: "R", bekleme: [4, 3, 2], enerji: 20, guc: [0.8, 1.2, 1.7], is: atil },
    sifa: { kod: 35, tus: "H", bekleme: 6, enerji: [40, 30, 20], guc: [4, 6, 10], is: sifa }
};

function deger(p, ad, alan)
{
    var v = TABLO[ad][alan];

    return Array.isArray(v) ? v[0] : v;
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function seviyeAtlat(c)
{
    var d = c.getSubject().getStates(),
        yeni = (d.getNumber("seviye_sifa") || 1) + 1;

    ["atil", "sifa"].forEach(function (ad) { d.setNumber("seviye_" + ad, yeni); });
    c.send("§6Yeteneklerin seviye " + yeni);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < deger(p, ad, "enerji") ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return deger(p, ad, "bekleme") - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var d = p.getStates(),
        bedel = deger(p, ad, "enerji");

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < bedel) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -bedel);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", bedel);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook(),
        guc = deger(p, "atil", "guc");

    p.setMotion(yon.x * guc, 0.35, yon.z * guc);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + deger(p, "sifa", "guc")));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```adimlar
1. Seviyeyi oku: `seviye = p.getStates().getNumber("seviye_" + ad) || 1`. Satır yoksa 0 gelir, `|| 1` onu 1 yapar.
2. Liste değilse aynen ver: `if (!Array.isArray(v)) return v;`
3. Sıra 0'dan başlar, seviye 1'den: `v[seviye - 1]`.
4. Taşmayı kes: `Math.min(seviye, v.length) - 1`
5. **Çalıştır**. R'ye bas, **Seviye atlat**, yeniden R'ye bas. İkincisi daha uzağa atmalı.
```

```cozum
var TABLO = {
    atil: { kod: 19, tus: "R", bekleme: [4, 3, 2], enerji: 20, guc: [0.8, 1.2, 1.7], is: atil },
    sifa: { kod: 35, tus: "H", bekleme: 6, enerji: [40, 30, 20], guc: [4, 6, 10], is: sifa }
};

function deger(p, ad, alan)
{
    var v = TABLO[ad][alan],
        seviye = p.getStates().getNumber("seviye_" + ad) || 1;

    if (!Array.isArray(v)) return v;

    return v[Math.min(seviye, v.length) - 1];
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function seviyeAtlat(c)
{
    var d = c.getSubject().getStates(),
        yeni = (d.getNumber("seviye_sifa") || 1) + 1;

    ["atil", "sifa"].forEach(function (ad) { d.setNumber("seviye_" + ad, yeni); });
    c.send("§6Yeteneklerin seviye " + yeni);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < deger(p, ad, "enerji") ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return deger(p, ad, "bekleme") - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var d = p.getStates(),
        bedel = deger(p, ad, "enerji");

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < bedel) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -bedel);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", bedel);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook(),
        guc = deger(p, "atil", "guc");

    p.setMotion(yon.x * guc, 0.35, yon.z * guc);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + deger(p, "sifa", "guc")));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil: { kod: 19, tus: "R", bekleme: [4, 3, 2], enerji: 20, guc: [0.8, 1.2, 1.7], is: atil },
    sifa: { kod: 35, tus: "H", bekleme: 6, enerji: [40, 30, 20], guc: [4, 6, 10], is: sifa }
};

function deger(p, ad, alan)
{
    var v = TABLO[ad][alan],
        seviye = p.getStates().getNumber("seviye_" + ad) || 1;

    if (!Array.isArray(v)) return v;

    return v[Math.min(seviye, v.length - 1)];
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function seviyeAtlat(c)
{
    var d = c.getSubject().getStates(),
        yeni = (d.getNumber("seviye_sifa") || 1) + 1;

    ["atil", "sifa"].forEach(function (ad) { d.setNumber("seviye_" + ad, yeni); });
    c.send("§6Yeteneklerin seviye " + yeni);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < deger(p, ad, "enerji") ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return deger(p, ad, "bekleme") - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var d = p.getStates(),
        bedel = deger(p, ad, "enerji");

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < bedel) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -bedel);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", bedel);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook(),
        guc = deger(p, "atil", "guc");

    p.setMotion(yon.x * guc, 0.35, yon.z * guc);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + deger(p, "sifa", "guc")));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```yanlis
var TABLO = {
    atil: { kod: 19, tus: "R", bekleme: [4, 3, 2], enerji: 20, guc: [0.8, 1.2, 1.7], is: atil },
    sifa: { kod: 35, tus: "H", bekleme: 6, enerji: [40, 30, 20], guc: [4, 6, 10], is: sifa }
};

function deger(p, ad, alan)
{
    var v = TABLO[ad][alan],
        seviye = p.getStates().getNumber("seviye_" + ad) || 1;

    if (!Array.isArray(v)) return v;

    return v[seviye - 1];
}

// ---- Hazır parçalar ----

function main(c)
{
    kur(c);
    basla(c);
}

function seviyeAtlat(c)
{
    var d = c.getSubject().getStates(),
        yeni = (d.getNumber("seviye_sifa") || 1) + 1;

    ["atil", "sifa"].forEach(function (ad) { d.setNumber("seviye_" + ad, yeni); });
    c.send("§6Yeteneklerin seviye " + yeni);
}

function basla(c)
{
    var p = c.getSubject(),
        d = p.getStates();

    if (!d.has("enerji")) d.setNumber("enerji", 100);

    dongu(c, p.getName(), d.add("gosterge_no", 1));
}

function dongu(c, kim, no)
{
    var p = c.getServer().getPlayer(kim),
        d = p ? p.getStates() : null;

    if (!p || d.getNumber("gosterge_no") !== no) return;

    d.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));
    gosterge(p);

    c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });
}

function gosterge(p)
{
    var enerji = p.getStates().getNumber("enerji"),
        yazi = "";

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            kalan = kalanSure(p, ad);

        if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";
        else yazi += (enerji < deger(p, ad, "enerji") ? "§c" : "§a") + y.tus + "  ";
    }

    p.sendActionBar(yazi + "§bEnerji " + enerji);
}

function kalanSure(p, ad)
{
    return deger(p, ad, "bekleme") - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;
}

function tus(c)
{
    var kod = c.getValue("key");

    for (var ad in TABLO)
    {
        if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);
    }
}

function kur(c)
{
    var sunucu = c.getServer(),
        ben = c.getScript();

    for (var ad in TABLO)
    {
        var y = TABLO[ad],
            sahip = sunucu.getHotkeyScript(y.kod);

        if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);
        else sunucu.setHotkey(y.kod, ben, "tus", false);
    }
}

function kullan(c, p, ad)
{
    var d = p.getStates(),
        bedel = deger(p, ad, "enerji");

    if (d.has("sersem")) return p.sendActionBar("§cSersemsin");
    if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");
    if (d.getNumber("enerji") < bedel) return p.sendActionBar("§cEnerjin yetmiyor");

    d.setNumber("son_" + ad, Date.now());
    d.add("enerji", -bedel);
    if (calistir(c, p, ad)) return;

    d.reset("son_" + ad);
    d.add("enerji", bedel);
    p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");
}

function calistir(c, p, ad)
{
    try
    {
        return TABLO[ad].is(c, p) !== false;
    }
    catch (e)
    {
        mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");

        return false;
    }
}

function atil(c, p)
{
    var yon = p.getLook(),
        guc = deger(p, "atil", "guc");

    p.setMotion(yon.x * guc, 0.35, yon.z * guc);
    toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");
}

function sifa(c, p)
{
    if (p.getHp() >= p.getMaxHp()) return false;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + deger(p, "sifa", "guc")));
    toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");
}

function toz(c, p, tur, ses)
{
    var k = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);
    c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);
}
```

```ipucu
Listenin sonunu aşan sıra `undefined` verir. Onunla yapılan hesap "sayı değil" (`NaN`) olur, enerji satırı bozulur.
```

```denetim
function ORT(s) { return { can: 4, kip: 0, taze: true, tuslar: [], defter: s ? { seviye_sifa: s, seviye_atil: s } : {} }; }
function sifa(d) { d.calistir(); d.tus("H", 1); return [d.ben.can - 4, 100 - d.puan("enerji")]; }
dene("Seviyesi olmayan birinci seviyede", function (d) { var r = sifa(d); d.olsun(r[0] === 4 && Math.abs(r[1] - 40) <= 1, "Defterde seviye satırı yok: şifa 4 can vermeli, 40 enerji almalı. " + r[0] + " can verdi, " + r[1] + " enerji aldı."); }, ORT());
dene("İkinci seviye ikinci sayı", function (d) { var r = sifa(d); d.olsun(r[0] === 6 && Math.abs(r[1] - 30) <= 1, "2. seviyede şifa 6 can vermeli, 30 enerji almalı. " + r[0] + " can verdi, " + r[1] + " enerji aldı."); }, ORT(2));
dene("Listeden yüksek seviye sonda kalıyor", function (d) { var r = sifa(d); d.olsun(r[0] === 10 && Math.abs(r[1] - 20) <= 1, "9. seviyede liste biter, son sayılar geçerli: 10 can, 20 enerji. " + r[0] + " can verdi, " + r[1] + " enerji aldı."); }, ORT(9));
dene("Bekleme de seviyeye bağlı", function (d) { d.calistir(); d.tus("R", 1); d.bekle(45); var z = d.ben.z; d.tus("R", 1); d.bekle(10); d.olsun(d.ben.z - z > 1, "3. seviyede atılma 2 saniyede dolar, 2,3 saniye sonra hâlâ çalışmadı."); }, ORT(3));
dene("Liste olmayan sayı aynen", function (d) { d.calistir(); d.tus("R", 1); var n = d.puan("enerji"); d.olsun(Math.abs(n - 80) <= 1, "Atılmanın enerjisi liste değil, tek bir sayı: 20. Atılınca 100'den 80 kalmalıydı, defterde " + n + " var. Liste değilse v'yi aynen ver: Array.isArray(v)"); }, ORT(2));
```

## Kendi oyununda yap
Çerçeveyi tek scripte koy ve iki oyuncuyla dene. Tuşlar bütün sunucuya açılır.

```liste
- Scripti `yetenek` adıyla kaydet, `main` fonksiyonunu bir kez çalıştır :: Tuşlar `c.getScript()` ile bu scripte bağlanır. Yeni kayıt ekledikçe bir kez daha çalıştır.
- **Oyuncu: giriş yaptı** olayına `basla` fonksiyonunu bağla :: Panel `=`, **Sunucu ayarları**. Yoksa yeniden giren oyuncunun göstergesi gelmez ve enerjisi dolmaz.
- İki oyuncuyla aynı anda aynı yeteneği kullan :: Bekleme ve enerji her oyuncunun kendi defterinde, birbirini etkilememeli.
- Bir yeteneği bilerek boz (`null` bir şeye nokta koy) ve bas :: Bedel geri gelmeli, günlükte yeteneğin adı görünmeli.
- Tabloda bir beklemeyi değiştir ve kaydet :: Gişe, gösterge ve tuş aynı anda yeni sayıyı kullanmalı.
```

## Son

- Ortak soru gişeye, özel iş yeteneğe, sayılar tabloya.
- Önce bütün sorular, sonra ödeme, en son iş. İş olmazsa bedel geri döner.
- Tek tuş fonksiyonu `c.getValue("key")` ile tablodan bulur. Tek döngü bütün göstergeyi çizer.
- Yeni yetenek demek bir kayıt ve bir fonksiyon demektir.

Göstergen şimdilik tek satır yazı. Sıradaki derste ekrana düğmeleri olan gerçek bir panel açacaksın.
