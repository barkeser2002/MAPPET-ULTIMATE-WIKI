# Süreli durumlar
slug: sureli-durumlar
seviye: zor
bolum: Kalıcı veri
sure: 13
simge: potion
ozet: Bazı kayıtlar kendiliğinden bitmeli: on dakikalık güç, bekleme süresi, üyelik. setExpiry ile son kullanma tarihi koy.
hedef: On dakikalık çift deneyim iksiri yapacak, kalan süreyi yazacak ve bitince oyuncuya haber vereceksin.

Markette süt alırsın, kutunun üstünde son kullanma tarihi yazar. Kimse gece gelip dolabını kontrol etmez, tarih geçince süt biter.

Defter satırına da böyle bir tarih yazabilirsin. Satırın kendisini silmeyi unutman mümkün değildir, çünkü onu Mappet siler.

## Son kullanma tarihi
bravo: Satır yazıldı, süresi kondu. 600 saniye sonra kimse dokunmadan silinecek.
ortam: {"defterGoster": true, "kontrol": ["ileri:540", "ileri:60"]}

Süreli satır iki emirdir. Önce satırı yaz, sonra kaç **saniye** yaşayacağını söyle:

```javascript
defter.setNumber("bekleme", 1);
defter.setExpiry("bekleme", 30);
```

Tuzak: burada birim **saniye**. `bekle` ve `scheduleScript` gibi işler tick sayar (20 tick bir saniye), `Date.now()` milisaniye sayar. On dakikaya `12000` yazarsan üç saatten uzun sürer.

Süre **gerçek saatle** işler. Oyuncu çıksa da, sunucu kapansa da akar. Mappet süresi dolanlara saniyede bir bakar.

```gorev
Oyuncuya 10 dakikalık çift deneyim ver: `cift_xp` satırı 1 olsun ve 10 dakika sonra kendiliğinden silinsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setNumber("cift_xp", 1);
    // 10 dakika sonra bitsin

    p.send("§bÇift deneyim başladı.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", 600);

    p.send("§bÇift deneyim başladı.");
}
```

```ipucu
`setExpiry` iki şey ister: hangi satır, kaç saniye. Satırın adı `setNumber` ile yazdığın adla aynı olmalı.
```

```denetim
dene("Güç hemen başlıyor", function (d) { d.calistir(); d.olsun(d.puan("cift_xp") === 1, "Çalışınca cift_xp 1 olmalı, defterde " + d.puan("cift_xp") + " var."); });
dene("9 dakika sonra hâlâ var", function (d) { d.calistir(); d.gunAtla(540 / 86400); d.bekle(21); d.olsun(d.puan("cift_xp") === 1, "9 dakika sonra satır silinmiş. Koyduğun süre 10 dakikadan kısa. Birim saniye: 10 dakika 600 eder."); });
dene("10 dakika sonra yok", function (d) { d.calistir(); d.gunAtla(601 / 86400); d.bekle(21); d.olsun(d.durum("cift_xp", false) === null, "10 dakika geçti ama satır hâlâ defterde." + (d.oyuncu.getStates().getExpiry("cift_xp") ? " Kalan süre: " + Math.round(d.oyuncu.getStates().getExpiry("cift_xp") / 60) + " dakika. Birim saniye." : " Süre hiç konmamış.")); });
```

```baska
var DAKIKA = 60;

function main(c)
{
    var s = c.getSubject().getStates();

    s.setNumber("cift_xp", 1);
    s.setExpiry("cift_xp", 10 * DAKIKA);
    c.getSubject().send("§bÇift deneyim başladı.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", 10 * 60 * 20);

    p.send("§bÇift deneyim başladı.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setNumber("cift_xp", 600);

    p.send("§bÇift deneyim başladı.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", 10);

    p.send("§bÇift deneyim başladı.");
}
```

## Ne kadar kaldı?
bravo: Oyuncu kalan süreyi saat gibi okuyor: 9:05.
ortam: {"defterGoster": true, "defter": {"cift_xp": 1}, "sureli": {"cift_xp": 545}, "kontrol": ["ileri:60", "ileri:540"]}

**`getExpiry`** kalan saniyeyi verir. Süresi olmayan ya da hiç bulunmayan satırda **0** verir.

Gelen sayı küsuratlıdır: `545.38` gibi. Oyuncuya dakika ve saniye yaz:

```javascript
Math.floor(125 / 60);    // 2 dakika
125 % 60;                // 5 saniye
```

Tuzak: 545 saniye `9:5` değil, `9:05` yazılır. Saniye 10'dan küçükse önüne 0 koy.

```gorev
Çift deneyim etkinse `Kalan süre 9:05` biçiminde yaz, küsuratı yukarı yuvarla. Etkin değilse `Etkin çift deneyimin yok.` yaz.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        kalan = p.getStates().getExpiry("cift_xp");

    p.send("§bKalan süre " + kalan);
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        kalan = Math.ceil(p.getStates().getExpiry("cift_xp")),
        saniye = kalan % 60;

    if (kalan <= 0)
    {
        p.send("§7Etkin çift deneyimin yok.");

        return;
    }

    p.send("§bKalan süre " + Math.floor(kalan / 60) + ":" + (saniye < 10 ? "0" : "") + saniye);
}
```

```ipucu
Önce yuvarla, sonra böl. Yuvarlamayı en sona bırakırsan `1:60` gibi bir saat çıkabilir.
```

```ipucu
Sıfır koymak: `(saniye < 10 ? "0" : "") + saniye`
```

```denetim
dene("9:05 doğru yazılıyor", function (d) { var s = d.oyuncu.getStates(); s.setNumber("cift_xp", 1); s.setExpiry("cift_xp", 545); d.calistir(); d.olsun(d.gordu(/9:05$/), "545 saniye kaldı, 9:05 yazmalıydı. Ekranda: " + d.sonMesaj()); });
dene("2:30 doğru yazılıyor", function (d) { var s = d.oyuncu.getStates(); s.setNumber("cift_xp", 1); s.setExpiry("cift_xp", 149.2); d.calistir(); d.olsun(d.gordu(/2:30$/), "149,2 saniye yukarı yuvarlanınca 2:30 eder. Ekranda: " + d.sonMesaj()); });
dene("Etkin değilken söylüyor", function (d) { d.calistir(); d.olsun(d.gordu(/yok/) && !d.gordu(/0:00/), "Çift deneyim yokken \"Etkin çift deneyimin yok.\" yazmalıydı. Ekranda: " + d.sonMesaj()); }, { defter: {}, sureli: {} });
dene("119,6 saniye 2:00 oluyor", function (d) { var s = d.oyuncu.getStates(); s.setNumber("cift_xp", 1); s.setExpiry("cift_xp", 119.6); d.calistir(); d.olsun(d.gordu(/2:00$/), "119,6 saniye yukarı yuvarlanınca 2:00 eder, ekranda: " + d.sonMesaj() + ". Önce bütün süreyi yuvarla, dakikaya sonra böl."); });
```

```baska
function ikiHane(n)
{
    return ("0" + n).slice(-2);
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        kalan = Math.ceil(s.getExpiry("cift_xp"));

    if (!s.has("cift_xp")) return p.send("§7Etkin çift deneyimin yok.");

    p.send("§bKalan süre " + (kalan - kalan % 60) / 60 + ":" + ikiHane(kalan % 60));
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        kalan = Math.ceil(p.getStates().getExpiry("cift_xp"));

    if (kalan <= 0)
    {
        p.send("§7Etkin çift deneyimin yok.");

        return;
    }

    p.send("§bKalan süre " + Math.floor(kalan / 60) + ":" + kalan % 60);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        kalan = Math.ceil(p.getStates().getExpiry("cift_xp")),
        saniye = kalan % 60;

    p.send("§bKalan süre " + Math.floor(kalan / 60) + ":" + (saniye < 10 ? "0" : "") + saniye);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        kalan = Math.floor(p.getStates().getExpiry("cift_xp")),
        saniye = kalan % 60;

    if (kalan <= 0)
    {
        p.send("§7Etkin çift deneyimin yok.");

        return;
    }

    p.send("§bKalan süre " + Math.floor(kalan / 60) + ":" + (saniye < 10 ? "0" : "") + saniye);
}
```

## Yeniden yazmak süreyi uzatmaz
bravo: Kampa her dönüşte süre yeniden 300 saniye.
ortam: {"defterGoster": true, "kontrol": ["ileri:240"]}

Oyuncu kamp ateşinde dinlenince beş dakikalık `dinc` gücü alıyor. Oyuncular şikâyetçi: "Ateşe yeniden oturdum, gücüm yine de bitti."

Kod satırı yeniden yazıyor: `setNumber("dinc", 1)`. Ama **değeri yazmak süreye dokunmaz.** Süt kutusuna yeni süt koymak, üstündeki tarihi değiştirmez. Süreyi yalnız **`setExpiry`** değiştirir. `add` için de aynısı geçerlidir.

İki sonuç daha:

- `setExpiry("dinc", 0)` tarihi siler. Satır kalır ve artık **hiç bitmez**.
- `reset("dinc")` hem satırı hem tarihini siler.

```gorev
Oyuncu ateşe her oturduğunda `dinc` süresi baştan 300 saniye olsun.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        ilk = !defter.has("dinc");

    defter.setNumber("dinc", 1);

    if (ilk)
    {
        defter.setExpiry("dinc", 300);
    }

    p.send("§aDinlendin, beş dakika dinçsin.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setNumber("dinc", 1);
    defter.setExpiry("dinc", 300);
    p.send("§aDinlendin, beş dakika dinçsin.");
}
```

```ipucu
Süreyi yazan satır bir `if` içinde duruyor. O `if` ikinci oturuşta geçmiyor.
```

```denetim
dene("İlk oturuşta beş dakika", function (d) { d.calistir(); d.olsun(Math.round(d.oyuncu.getStates().getExpiry("dinc")) === 300, "İlk oturuşta 300 saniye olmalı, kalan " + Math.round(d.oyuncu.getStates().getExpiry("dinc")) + "."); });
dene("İkinci oturuş süreyi yeniliyor", function (d) { d.calistir(); d.gunAtla(200 / 86400); d.bekle(21); d.calistir(); var n = Math.round(d.oyuncu.getStates().getExpiry("dinc")); d.olsun(n === 300, "200 saniye sonra yeniden oturdu. Süre 300 olmalıydı, " + n + " saniye kaldı."); });
dene("Süre üst üste binmiyor ve sonunda bitiyor", function (d) { d.calistir(); d.calistir(); d.calistir(); d.gunAtla(302 / 86400); d.bekle(21); d.olsun(d.durum("dinc", false) === null, "Üç kez oturdu, 302 saniye geçti ama dinc hâlâ duruyor. Kalan: " + Math.round(d.oyuncu.getStates().getExpiry("dinc"))); });
```

```baska
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.reset("dinc");
    defter.setNumber("dinc", 1);
    defter.setExpiry("dinc", 300);
    p.send("§aDinlendin, beş dakika dinçsin.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    if (defter.getNumber("dinc") !== 1)
    {
        defter.setNumber("dinc", 1);
        defter.setExpiry("dinc", 300);
    }

    defter.setNumber("dinc", 1);
    p.send("§aDinlendin, beş dakika dinçsin.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setNumber("dinc", 1);
    defter.setExpiry("dinc", defter.getExpiry("dinc") + 300);
    p.send("§aDinlendin, beş dakika dinçsin.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates();

    defter.setExpiry("dinc", 300);
    defter.reset("dinc");
    defter.setNumber("dinc", 1);
    p.send("§aDinlendin, beş dakika dinçsin.");
}
```

## Biterken evindeydi

Ece'nin on dakikalık gücü var. Üç dakika sonra oyundan çıktı ve ertesi gün girdi. Süre o evdeyken dolmuştu. Satır ne zaman silinir?

```secenek
- [x] Ece girince, ilk denetimde :: Mappet süreleri saniyede bir, sunucu defterinde ve çevrimiçi oyuncularda denetler. Ece'nin defteri çevrimdışıyken açık değildir; girdiğinde ilk denetim satırı siler ve durum değişti tetikleyicisi o anda çalışır.
- [ ] Süre dolduğu saniyede, Ece çevrimdışı olsa da :: Süre o saniyede dolar ama satırı silecek kimse yoktur: Ece'nin defteri oyuncu dosyasında kapalı durur.
- [ ] Hiç silinmez, çünkü o an kaçtı :: Mappet anı değil tarihi tutar. Tarih geçmişse ilk bakışta silinir.
- [ ] Kalan yedi dakika Ece girince akmaya başlar :: Süre oyun saatiyle değil gerçek saatle işler. Çevrimdışı geçen zaman da sayılır.
```

## Bitince haber ver
bravo: Mappet satırı sildiği anda seni çağırdı, sen de yalnız ilgilendiğin satıra baktın.
bolumler: settings, scripts
ortam: {"kontrol": ["f6", "ileri:540", "ileri:60"], "defterGoster": true}

Satır sessizce silinirse oyuncu gücünün bittiğini bilmez. Mappet bir defter satırı her değiştiğinde **Mappet: durum değişti** tetikleyicisini çalıştırır. Süre dolunca olan silme de bir değişikliktir.

Script üç değer alır:

- `c.getValue("key")`: değişen satırın adı
- `c.getValue("previous")`: eski değer
- `c.getValue("current")`: yeni değer. Satır **silindiyse `null`**

Tuzak: bu tetikleyici **her** satır için çalışır. Altın artınca da, görev ilerleyince de. Script önce "bu benim satırım mı" diye sormazsa oyuncu her altında "gücün bitti" mesajı alır.

İkinci tuzak: sunucu defterindeki bir satır değişince **özne yoktur**, `c.getSubject()` boş gelir.

```kurulum
{"scripts": {"iksir": "function main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates();\n\n    defter.setNumber(\"cift_xp\", 1);\n    defter.setExpiry(\"cift_xp\", 600);\n    p.send(\"§bÇift deneyim: 10 dakika.\");\n}\n", "bitti": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n"}, "settings": {}}
```

```gorev
`bitti` scriptini **Mappet: durum değişti** tetikleyicisine bağla. Mesaj yalnız `cift_xp` **silinince** gelsin.
```

```adimlar
1. **Sunucu ayarları** panelinde **Mappet: durum değişti** seç, **Script** tetikleyicisi ekle, script `bitti`.
2. `bitti` scriptinde `var p` satırının altına yaz:

        if (!p || c.getValue("key") !== "cift_xp" || c.getValue("current") !== null) return;

3. `iksir` scriptini çalıştır: "bitti" mesajı **gelmemeli**.
4. Oyunun altındaki zaman düğmesine basıp 10 dakikayı geçir: mesaj gelmeli.
```

```cozum
k.scripts["bitti"] = "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || c.getValue(\"key\") !== \"cift_xp\" || c.getValue(\"current\") !== null) return;\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n";
k.settings.state_changed = [{"tur": "script", "siklik": 1, "ad": "bitti", "fonksiyon": "", "satirici": false, "kod": ""}];
yap("calistir:iksir");
```

```ipucu
`current` için `!c.getValue("current")` yazma: değer 0 olduğunda da doğru çıkar. Silinmeyi yalnız `null` anlatır.
```

```ipucu
Script süreyle hiç ilgilenmez. Satırı kim silerse silsin (süre ya da `reset`), haber aynı yoldan gelir.
```

```denetim
dene("Süre dolunca mesaj geliyor", function (d) { d.script("iksir"); d.temizle(); d.gunAtla(601 / 86400); d.bekle(21); var h = d.olay("scripthatasi")[0]; d.olsun(!h, "bitti scriptinde hata: " + (h || { hata: {} }).hata.mesaj); d.olsun(d.sohbet().some(function (y) { return /bitti/.test(y); }), "10 dakika geçti, satır silindi ama mesaj gelmedi. Tetikleyici bağlı mı, koşul silinmeyi (current null) yakalıyor mu?"); });
dene("Başlarken mesaj gelmiyor", function (d) { d.script("iksir"); d.olsun(!d.sohbet().some(function (y) { return /bitti/.test(y); }), "İksir içilince de \"bitti\" yazdı. Satır o anda silinmedi, yazıldı: current değeri null değil 1."); });
dene("Başka satırlar mesaj getirmiyor", function (d) { var s = d.oyuncu.getStates(); s.setNumber("altin", 5); s.reset("altin"); d.olsun(!d.sohbet().some(function (y) { return /bitti/.test(y); }), "altin satırı silinince de \"bitti\" yazdı. key değerine bak."); });
dene("Sunucu defteri değişince hata yok", function (d) { var s = d.ortam.defter; s.setNumber("cift_xp", 1); s.reset("cift_xp"); var h = d.olay("scripthatasi")[0]; d.olsun(!h, "Sunucu defterindeki değişimde script durdu: " + (h || { hata: {} }).hata.mesaj + ". Özne boş gelebilir."); });
dene("Değer 0 olunca mesaj gelmiyor", function (d) { var s = d.oyuncu.getStates(); s.setNumber("cift_xp", 1); d.temizle(); s.setNumber("cift_xp", 0); d.olsun(!d.sohbet().some(function (y) { return /bitti/.test(y); }), "cift_xp silinmedi, yalnız 0 oldu, ama \"bitti\" yazdı. Silinen satırda current null olur: === null ile sor."); });
```

```baska
k.scripts["bitti"] = "function main(c)\n{\n    var p = c.getSubject(),\n        ad = c.getValue(\"key\"),\n        yeni = c.getValue(\"current\");\n\n    if (ad === \"cift_xp\" && yeni === null && p !== null)\n    {\n        p.send(\"§7Çift deneyimin bitti.\");\n    }\n}\n";
k.settings.state_changed = [{"tur": "script", "siklik": 1, "ad": "bitti", "fonksiyon": "main", "satirici": false, "kod": ""}];
```

```yanlis
k.scripts["bitti"] = "function main(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n";
k.settings.state_changed = [{"tur": "script", "siklik": 1, "ad": "bitti", "fonksiyon": "", "satirici": false, "kod": ""}];
```

```yanlis
k.scripts["bitti"] = "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || c.getValue(\"key\") !== \"cift_xp\") return;\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n";
k.settings.state_changed = [{"tur": "script", "siklik": 1, "ad": "bitti", "fonksiyon": "", "satirici": false, "kod": ""}];
```

```yanlis
k.scripts["bitti"] = "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || c.getValue(\"key\") !== \"cift_xp\" || c.getValue(\"current\") !== 0) return;\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n";
k.settings.state_changed = [{"tur": "script", "siklik": 1, "ad": "bitti", "fonksiyon": "", "satirici": false, "kod": ""}];
```

```yanlis
k.scripts["bitti"] = "function main(c)\n{\n    var p = c.getSubject();\n\n    if (c.getValue(\"key\") !== \"cift_xp\" || c.getValue(\"current\") !== null) return;\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n";
k.settings.state_changed = [{"tur": "script", "siklik": 1, "ad": "bitti", "fonksiyon": "", "satirici": false, "kod": ""}];
```

```yanlis
k.scripts["bitti"] = "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || c.getValue(\"key\") !== \"cift_xp\" || c.getValue(\"current\") !== null) return;\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n";
```

## setExpiry mi, saat mi?

Önbellek gibi işlerde süreyi `Date.now()` ile kendin de hesaplayabilirsin: deftere bitiş saatini yazar, her soruşta karşılaştırırsın. İki yol da doğru, işleri farklı.

- **`setExpiry`**: satır kendiliğinden silinir, bitince haber gelir, hesap yapmazsın. Mappet saniyede bir baktığı için bir saniyeden ince ölçemez ve geçmişi hatırlamaz: satır gidince "ne zaman bitti" bilgisi de gider.
- **`Date.now()` yazmak**: satır kalır. Geçen süreyi ölçer, takvim günü sorar, yarım saniyeyi ayırır. Temizlik ve bitiş haberi senin işindir.

```gorev
Her işi kendine uygun yola taşı.
```

```tasi
- Bir saatlik VIP gücü, bitince mesaj gitsin => setExpiry :: Kendiliğinden silinir ve durum değişti tetikleyicisi haber verir.
- Oyuncu en son ne zaman girdi? => Date.now() yazmak :: Bu bir geçmiş bilgisidir, bitmesi gerekmez. Saati yazarsın, farkı alırsın.
- Sandık açma beklemesi, 6 saat => setExpiry :: Satır varsa bekliyordur, yoksa açabilir. Kalan süreyi getExpiry verir.
- Vuruşlar arası yarım saniye => Date.now() yazmak :: Mappet süreleri saniyede bir denetler, yarım saniyeyi ayıramaz.
- Bölge koşulu "bu güç var mı" diye soracak => setExpiry :: Koşul bloğu yalnız satıra bakar. Süresi dolan satır yok olur, koşul da doğru cevap verir.
- Günlük ödül: takvim günü değişince => Date.now() yazmak :: Sorulan 24 saat değil, yeni gün. Gün numarasını yazıp karşılaştır.
```

## Görev: çift deneyim iksiri
bravo: İksir bir işareti koyuyor, ödül o işarete bakıyor. Süreyi ikisi de saymıyor.
bolumler: scripts, settings
ac: scripts/iksir
ortam: {"kontrol": ["esya", "f6", "ileri:540", "ileri:60"], "defterGoster": true}

Parçaları birleştir. Oyuncunun elinde iki iksir var, sağ tık `iksir` scriptini çalıştırıyor. Oyun ödüllerini `odul` scripti veriyor. Bitiş mesajı hazır.

İki scriptin birbirini çağırmasına gerek yok. Aralarında tek bir işaret var: `cift_xp` satırı. `iksir` onu koyar, `odul` "var mı" diye bakar.

Tuzak: güç sürerken içilen ikinci iksir **boşa gitmesin**. Önce denetle, sonra eşyayı al.

```kurulum
{"scripts": {"iksir": "function main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates(),\n        yigin = p.getMainItem();\n\n    // güç sürüyorsa söyle ve dur\n\n    // bir iksir eksilt, gücü başlat\n}\n", "odul": "function main(c)\n{\n    var p = c.getSubject(),\n        xp = 5;\n\n    p.addXp(xp);\n    p.send(\"§a+\" + xp + \" deneyim\");\n}\n", "bitti": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || c.getValue(\"key\") !== \"cift_xp\" || c.getValue(\"current\") !== null) return;\n\n    p.send(\"§7Çift deneyimin bitti.\");\n}\n"}, "settings": {"state_changed": [{"tur": "script", "siklik": 1, "ad": "bitti", "fonksiyon": "", "satirici": false, "kod": ""}]}, "items": {"0": {"id": "potion", "n": 2, "ad": "§bÇift Deneyim İksiri", "lore": ["§7Sağ tıkla: 10 dakika çift deneyim"], "interact_with_air": [{"tur": "script", "siklik": 1, "ad": "iksir", "fonksiyon": "", "satirici": false, "kod": ""}]}}}
```

```gorev
İksiri yaz: güç yoksa bir iksir eksilsin ve `cift_xp` 600 saniyeliğine 1 olsun; güç sürüyorsa iksir eksilmesin. `odul`, güç varken 5 yerine 10 deneyim versin.
```

```adimlar
1. `iksir` scriptinde ilk yorumun yerine: `cift_xp` varsa mesaj yaz ve `return;`
2. İkinci yorumun yerine:

        yigin.setCount(yigin.getCount() - 1);
        defter.setNumber("cift_xp", 1);
        defter.setExpiry("cift_xp", 600);

3. `odul` scriptinde `var` satırlarının altına: `if (p.getStates().has("cift_xp")) xp = xp * 2;`
4. Oyunda iksire sağ tıkla, `odul` scriptini çalıştır: `+10 deneyim`. Zamanı ileri al, yeniden çalıştır: `+5 deneyim`.
```

```cozum
k.scripts["iksir"] = "function main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates(),\n        yigin = p.getMainItem();\n\n    if (defter.has(\"cift_xp\"))\n    {\n        p.send(\"§cÇift deneyimin zaten sürüyor.\");\n\n        return;\n    }\n\n    yigin.setCount(yigin.getCount() - 1);\n    defter.setNumber(\"cift_xp\", 1);\n    defter.setExpiry(\"cift_xp\", 600);\n    p.send(\"§bÇift deneyim: 10 dakika.\");\n}\n";
k.scripts["odul"] = "function main(c)\n{\n    var p = c.getSubject(),\n        xp = 5;\n\n    if (p.getStates().has(\"cift_xp\"))\n    {\n        xp = xp * 2;\n    }\n\n    p.addXp(xp);\n    p.send(\"§a+\" + xp + \" deneyim\");\n}\n";
yap("esya:sag");
```

```ipucu
Süreyi `odul` içinde hesaplama. Satır varsa güç vardır, yoksa yoktur. Bütün yük Mappet'te.
```

```denetim
dene("İksir gücü 10 dakika başlatıyor", function (d) { d.is({ tur: "esya" }); d.olsun(d.puan("cift_xp") === 1 && Math.round(d.oyuncu.getStates().getExpiry("cift_xp")) === 600, "İksirden sonra cift_xp " + d.puan("cift_xp") + ", kalan süre " + Math.round(d.oyuncu.getStates().getExpiry("cift_xp")) + " saniye. Beklenen 1 ve 600."); d.olsun(d.oyuncudaki("potion") === 1, "İki iksirden biri eksilmeliydi, çantada " + d.oyuncudaki("potion") + " tane var."); });
dene("Sürerken ikinci iksir harcanmıyor", function (d) { d.is({ tur: "esya" }); d.gunAtla(300 / 86400); d.bekle(21); d.is({ tur: "esya" }); d.olsun(d.oyuncudaki("potion") === 1, "Güç sürerken ikinci iksir de gitti. Önce cift_xp var mı diye bak, eşyayı sonra al."); d.olsun(Math.round(d.oyuncu.getStates().getExpiry("cift_xp")) < 305, "İksir harcanmadı ama süre değişti: " + Math.round(d.oyuncu.getStates().getExpiry("cift_xp"))); });
dene("Ödül güç varken 10, yokken 5", function (d) { d.script("odul"); var a = d.sonMesaj(); d.olsun(/5 deneyim/.test(a), "Güç yokken 5 deneyim gelmeliydi. Ekranda: " + a); d.is({ tur: "esya" }); d.script("odul"); d.olsun(/10 deneyim/.test(d.sonMesaj()), "Güç varken 10 deneyim gelmeliydi. Ekranda: " + d.sonMesaj()); });
dene("Süre bitince her şey eski haline dönüyor", function (d) { d.is({ tur: "esya" }); d.gunAtla(601 / 86400); d.bekle(21); d.script("odul"); d.olsun(/[^\d]5 deneyim/.test(d.sonMesaj()), "10 dakika sonra ödül yeniden 5 olmalıydı. Ekranda: " + d.sonMesaj()); d.is({ tur: "esya" }); d.olsun(d.puan("cift_xp") === 1, "Güç bittikten sonra ikinci iksir içilebilmeliydi."); });
dene("Deneyim gerçekten veriliyor", function (d) { var p = d.oyuncu, h = p._; p.setXp(0, 0); function xp() { return h.seviye * 7 + h.xp; } d.script("odul"); var a = xp(); d.olsun(a === 5, "Güç yokken oyuncuya " + a + " deneyim verildi, 5 olmalıydı. Yazıdaki sayı ile addXp içindeki sayı aynı kutudan gelsin."); d.is({ tur: "esya" }); d.script("odul"); var b = xp() - a; d.olsun(b === 10, "Güç varken ekranda \"" + d.sonMesaj() + "\" yazdı ama oyuncuya " + b + " deneyim verildi, 10 olmalıydı."); });
```

```baska
k.scripts["iksir"] = "function main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates(),\n        yigin = p.getMainItem();\n\n    if (defter.getExpiry(\"cift_xp\") > 0)\n    {\n        p.send(\"§cÇift deneyimin zaten sürüyor.\");\n\n        return;\n    }\n\n    yigin.setCount(yigin.getCount() - 1);\n    defter.setNumber(\"cift_xp\", 1);\n    defter.setExpiry(\"cift_xp\", 600);\n    p.send(\"§bÇift deneyim: 10 dakika.\");\n}\n";
k.scripts["odul"] = "function main(c)\n{\n    var p = c.getSubject(),\n        xp = p.getStates().getNumber(\"cift_xp\") === 1 ? 10 : 5;\n\n    p.addXp(xp);\n    p.send(\"§a+\" + xp + \" deneyim\");\n}\n";
```

```yanlis
k.scripts["iksir"] = "function main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates(),\n        yigin = p.getMainItem();\n\n    yigin.setCount(yigin.getCount() - 1);\n\n    if (defter.has(\"cift_xp\"))\n    {\n        p.send(\"§cÇift deneyimin zaten sürüyor.\");\n\n        return;\n    }\n\n    defter.setNumber(\"cift_xp\", 1);\n    defter.setExpiry(\"cift_xp\", 600);\n    p.send(\"§bÇift deneyim: 10 dakika.\");\n}\n";
k.scripts["odul"] = "function main(c)\n{\n    var p = c.getSubject(),\n        xp = 5;\n\n    if (p.getStates().has(\"cift_xp\"))\n    {\n        xp = xp * 2;\n    }\n\n    p.addXp(xp);\n    p.send(\"§a+\" + xp + \" deneyim\");\n}\n";
```

```yanlis
k.scripts["iksir"] = "function main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates(),\n        yigin = p.getMainItem();\n\n    if (defter.has(\"cift_xp\"))\n    {\n        p.send(\"§cÇift deneyimin zaten sürüyor.\");\n\n        return;\n    }\n\n    yigin.setCount(yigin.getCount() - 1);\n    defter.setNumber(\"cift_xp\", 1);\n    p.send(\"§bÇift deneyim: 10 dakika.\");\n}\n";
k.scripts["odul"] = "function main(c)\n{\n    var p = c.getSubject(),\n        xp = 5;\n\n    if (p.getStates().has(\"cift_xp\"))\n    {\n        xp = xp * 2;\n    }\n\n    p.addXp(xp);\n    p.send(\"§a+\" + xp + \" deneyim\");\n}\n";
```

```yanlis
k.scripts["iksir"] = "function main(c)\n{\n    var p = c.getSubject(),\n        defter = p.getStates(),\n        yigin = p.getMainItem();\n\n    if (defter.has(\"cift_xp\"))\n    {\n        p.send(\"§cÇift deneyimin zaten sürüyor.\");\n\n        return;\n    }\n\n    yigin.setCount(yigin.getCount() - 1);\n    defter.setNumber(\"cift_xp\", 1);\n    defter.setExpiry(\"cift_xp\", 600);\n    p.send(\"§bÇift deneyim: 10 dakika.\");\n}\n";
k.scripts["odul"] = "function main(c)\n{\n    var p = c.getSubject(),\n        xp = 10;\n\n    p.addXp(xp);\n    p.send(\"§a+\" + xp + \" deneyim\");\n}\n";
```

## Zor hali: süreler birikiyor
bravo: Üç iksir yarım saat etti, dördüncüsü çantada kaldı, süresiz güç de korundu.
ortam: {"taze": "kod", "esyalar": [{"id": "potion", "n": 5, "ad": "§bÇift Deneyim İksiri"}], "defterGoster": true, "kontrol": ["ileri:540"]}

Oyuncular iki iksiri peş peşe içmek istiyor. Kalan süre yanmasın, **üstüne eklensin**. Yeni süre, kalan ile 600'ün toplamıdır.

İki sınır durumu var:

- Oyuncu 50 iksir biriktirip bir günlük güç almasın. Toplam `ENCOK` saniyeyi geçecekse iksir **harcanmasın**.
- Yönetici bazı oyunculara **süresiz** `cift_xp` vermiş. O satır var ama `getExpiry` 0 diyor. Dikkat etmezsen iksir, süresiz gücü on dakikalık yapar. Yani 0 iki anlama gelir: "satır yok" ya da "süresi yok". Ayırmak için **`has`** gerekir.

```gorev
İkinci iksir kalan sürenin üstüne eklensin. Toplam `ENCOK` süreyi geçecekse ya da güç süresizse iksir harcanmasın, süre değişmesin.
```

```baslangic
var SURE = 600,
    ENCOK = 1800;

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        yigin = p.getMainItem();

    yigin.setCount(yigin.getCount() - 1);
    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", SURE);
    p.send("§bÇift deneyim: 10 dakika.");
}
```

```cozum
var SURE = 600,
    ENCOK = 1800;

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        yigin = p.getMainItem(),
        kalan = defter.getExpiry("cift_xp");

    if (defter.has("cift_xp") && kalan === 0)
    {
        p.send("§cÇift deneyimin süresiz, iksire gerek yok.");

        return;
    }

    if (kalan + SURE > ENCOK)
    {
        p.send("§cEn çok 30 dakika biriktirebilirsin.");

        return;
    }

    yigin.setCount(yigin.getCount() - 1);
    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", kalan + SURE);
    p.send("§bÇift deneyim: " + Math.ceil((kalan + SURE) / 60) + " dakika.");
}
```

```ipucu
Kalan süreyi **yazmadan önce** oku ve bir kutuda tut.
```

```ipucu
Üç durum: satır yok (kalan 0, `has` yanlış), süreli (kalan 0'dan büyük), süresiz (kalan 0, `has` doğru).
```

```denetim
dene("İkinci iksir üstüne ekleniyor", function (d) { d.calistir(); d.gunAtla(200 / 86400); d.bekle(21); d.calistir(); var n = Math.round(d.oyuncu.getStates().getExpiry("cift_xp")); d.olsun(Math.abs(n - 999) < 3, "İlk iksirden 400 saniye kalmıştı, 600 daha eklenince 1000 olmalıydı. Kalan: " + n); });
dene("30 dakikayı geçirecek iksir harcanmıyor", function (d) { for (var i = 0; i < 4; i++) d.calistir(); var n = Math.round(d.oyuncu.getStates().getExpiry("cift_xp")); d.olsun(n === 1800, "Üç iksir 1800 saniye eder, dördüncü eklenmemeliydi. Kalan: " + n); d.olsun(d.oyuncudaki("potion") === 2, "5 iksirden 3'ü harcanmalıydı, çantada " + d.oyuncudaki("potion") + " kaldı."); });
dene("Süresiz güç süreliye dönmüyor", function (d) { d.calistir(); d.olsun(d.oyuncu.getStates().getExpiry("cift_xp") === 0, "Süresiz cift_xp artık " + Math.round(d.oyuncu.getStates().getExpiry("cift_xp")) + " saniye sonra bitecek. has doğru ve getExpiry 0 ise güç süresizdir."); d.olsun(d.oyuncudaki("potion") === 5, "Süresiz gücü olan oyuncunun iksiri boşa gitti."); }, { defter: { cift_xp: 1 } });
dene("Bittikten sonra baştan başlıyor", function (d) { d.calistir(); d.gunAtla(700 / 86400); d.bekle(21); d.calistir(); var n = Math.round(d.oyuncu.getStates().getExpiry("cift_xp")); d.olsun(n === 600, "Güç bitmişti, yeni iksir 600 saniye vermeliydi. Kalan: " + n); });
```

```baska
var SURE = 600,
    ENCOK = 1800;

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        yigin = p.getMainItem(),
        kalan = defter.getExpiry("cift_xp");

    if (!kalan && defter.getNumber("cift_xp") === 1)
    {
        p.send("§cÇift deneyimin süresiz, iksire gerek yok.");

        return;
    }

    if (Math.round(kalan) > ENCOK - SURE)
    {
        p.send("§cEn çok 30 dakika biriktirebilirsin.");

        return;
    }

    yigin.setCount(yigin.getCount() - 1);
    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", kalan + SURE);
    p.send("§bÇift deneyim: " + Math.ceil((kalan + SURE) / 60) + " dakika.");
}
```

```yanlis
var SURE = 600,
    ENCOK = 1800;

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        yigin = p.getMainItem(),
        kalan = defter.getExpiry("cift_xp");

    if (kalan + SURE > ENCOK)
    {
        p.send("§cEn çok 30 dakika biriktirebilirsin.");

        return;
    }

    yigin.setCount(yigin.getCount() - 1);
    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", kalan + SURE);
    p.send("§bÇift deneyim: " + Math.ceil((kalan + SURE) / 60) + " dakika.");
}
```

```yanlis
var SURE = 600,
    ENCOK = 1800;

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        yigin = p.getMainItem(),
        kalan = defter.getExpiry("cift_xp");

    if (defter.has("cift_xp") && kalan === 0)
    {
        p.send("§cÇift deneyimin süresiz, iksire gerek yok.");

        return;
    }

    yigin.setCount(yigin.getCount() - 1);
    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", Math.min(ENCOK, kalan + SURE));
    p.send("§bÇift deneyim: " + Math.ceil((kalan + SURE) / 60) + " dakika.");
}
```

```yanlis
var SURE = 600,
    ENCOK = 1800;

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        yigin = p.getMainItem(),
        kalan = defter.getExpiry("cift_xp");

    if (defter.has("cift_xp") && kalan > 0)
    {
        p.send("§cÇift deneyimin süresiz, iksire gerek yok.");

        return;
    }

    if (kalan + SURE > ENCOK)
    {
        p.send("§cEn çok 30 dakika biriktirebilirsin.");

        return;
    }

    yigin.setCount(yigin.getCount() - 1);
    defter.setNumber("cift_xp", 1);
    defter.setExpiry("cift_xp", kalan + SURE);
    p.send("§bÇift deneyim: " + Math.ceil((kalan + SURE) / 60) + " dakika.");
}
```

## Kendi oyununda yap

On dakikayı beklemek zorunda değilsin. Denerken süreyi 20 saniye yap, çalışınca 600 yaz.

```liste
- İksir scriptini gerçek bir eşyaya bağla ve iç. :: Eşya elindeyken `END` tuşu eşya tetikleyicilerini açar. **Oyuncu: Havaya tıklayınca** satırına Script ekle.
- REPL'de kalan süreyi sor. :: `s.getStates().getExpiry("cift_xp")`
- Süre dolmadan oyundan çık, bir dakika bekle, gir. :: Süre sen yokken de azalmış olmalı. Dolduysa bitiş mesajı girdikten hemen sonra gelir.
- Bekleme süreleri için eski `Date.now()` hesaplarını tara. :: Bitişte silinmesi gerekenler `setExpiry` ile kısalır. Geçmişi soranlar yerinde kalsın.
```

## Son
- `setExpiry("ad", saniye)` satıra son kullanma tarihi koyar. Birim saniye, saat gerçek saat.
- `getExpiry` kalan saniyeyi verir. 0 iki anlama gelir: satır yok ya da süresi yok. `has` ayırır.
- Değeri yeniden yazmak süreyi değiştirmez, yalnız `setExpiry` değiştirir.
- Süre dolunca satır silinir ve **Mappet: durum değişti** çalışır: `key` adı, `current` `null`.
- Oyuncu çevrimdışıysa silme, girdikten sonraki ilk denetimde olur.

Kayıtların artık kendi kendine de bitebiliyor. Sırada başka bir bütçe var: sunucunun saniyede 20 adımlık zamanı. Sıradaki ders **Tick bütçesi**.
