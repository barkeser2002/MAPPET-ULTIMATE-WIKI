# Toplu blok ve şematik
slug: toplu-blok
seviye: zor
bolum: Dünya işleri
sure: 15
simge: stonebrick
ozet: Yapıyı yıkılmadan önce kaydet; savaş bitince duvarlar alttan üste geri örülsün.
hedef: Bir yapının kaydını alacak, yıkıldıktan sonra kat kat geri kuracak ve kendini onaran bir arena yazacaksın.

Boss kaleyi yıkıyor. Güzel sahne, ama ikinci grup geldiğinde ortada kale yok. Her savaştan sonra duvarı elle örecek değilsin.

Çözüm bir **şematik**: bir kutunun içindeki bütün blokların kaydı. Fotoğraf gibi düşün. Vazo kırılmadan çekersen sonra ona bakıp aynısını yaparsın. Kırıldıktan sonra çekersen elinde kırık vazonun fotoğrafı kalır.

## Duvarı tek satırda ör
bravo: Yirmi altı blok, iki satır. Köşeleri bilmen yetti.

`setBlock` tek blok koyar. `fill` iki köşe ister ve aradaki **bütün kutuyu** doldurur:

```javascript
dunya.fill(blok, x1, y1, z1, x2, y2, z2);
```

İki köşe de kutunun içindedir; hangisini önce yazdığın fark etmez. Hava da bir bloktur: `minecraft:air` ile doldurduğun yer boşalır.

`fill` sana sormaz. Bir milyondan fazla blokluk kutuda varsayılan ayarla yalnız günlüğe bir uyarı yazar, sonra yine de doldurur ve sunucu o süre boyunca donar. **Scriptler** ayarlarındaki **Çok büyük doldurmaları durdur** açıksa hiç blok koymadan hata verir. Sınırı **Doldurma boyutu sınırı** belirler.

```gorev
Kalenin ön duvarını ör: `tas` ile `-3, 64, 6` köşesinden `3, 67, 6` köşesine. Sonra kapıyı aç: `hava` ile `0, 64, 6` ve `0, 65, 6` arası.
```

```adimlar
1. `tas` satırının altına ilk `fill` çağrısını yaz: önce blok, sonra iki köşe.
2. Altına kapı için ikinci `fill` çağrısını yaz. Sıra önemli: kapı duvardan sonra açılır.
3. **Çalıştır**'a bas ve duvara bak.
```

```baslangic
function main(c)
{
    var dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0),
        hava = mappet.createBlockState("minecraft:air", 0);

    dunya.setBlock(tas, -3, 64, 6);
}
```

```cozum
function main(c)
{
    var dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0),
        hava = mappet.createBlockState("minecraft:air", 0);

    dunya.fill(tas, -3, 64, 6, 3, 67, 6);
    dunya.fill(hava, 0, 64, 6, 0, 65, 6);
}
```

```ipucu
Duvar: `dunya.fill(tas, -3, 64, 6, 3, 67, 6);`
```

```ipucu
Kapı bir blok genişliğinde, iki blok yüksekliğindedir: iki köşenin x ve z değeri aynı, y değeri farklıdır.
```

```denetim
dene("Duvar tamam", function (d) { d.calistir(); var n = d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.olsun(n > 1, "Duvarda " + n + " blok var. fill ile -3, 64, 6 köşesinden 3, 67, 6 köşesine kadar doldur."); d.olsun(d.blok(-3, 64, 6) === "stonebrick" && d.blok(3, 67, 6) === "stonebrick" && d.blok(3, 64, 6) === "stonebrick", "Duvarın bir köşesi eksik. İlk köşe -3, 64, 6 ve karşı köşe 3, 67, 6."); });
dene("Kapı açık", function (d) { d.calistir(); d.olsun(d.blok(0, 64, 6) === "air" && d.blok(0, 65, 6) === "air", "Kapının yerinde " + (d.blok(0, 64, 6) === "air" ? "üst" : "alt") + " blok dolu. Önce duvar, sonra kapı: kapıyı hava ile en son aç."); d.olsun(d.say("stonebrick", -3, 64, 6, 3, 67, 6) === 26, "Duvarda 26 taş kalmalı, " + d.say("stonebrick", -3, 64, 6, 3, 67, 6) + " var. Kapı yalnız iki blok."); });
dene("Duvarın dışına taşmıyor", function (d) { d.calistir(); d.olsun(d.say("stonebrick", -8, 63, 0, 8, 72, 12) <= 28, "Duvarın dışına da taş kondu. İki köşenin z değeri 6 olmalı."); });
```

```yanlis
function main(c)
{
    var dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0),
        hava = mappet.createBlockState("minecraft:air", 0);

    dunya.fill(hava, 0, 64, 6, 0, 65, 6);
    dunya.fill(tas, -3, 64, 6, 3, 67, 6);
}
```

```yanlis
function main(c)
{
    var dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0),
        hava = mappet.createBlockState("minecraft:air", 0);

    dunya.fill(tas, -3, 64, 6, 3, 67, 6);
    dunya.fill(hava, 0, 64, 6, 0, 67, 6);
}
```

```baska
function main(c)
{
    var dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0),
        hava = mappet.createBlockState("minecraft:air", 0);

    dunya.fill(tas, 3, 67, 6, -3, 64, 6);
    dunya.removeBlock(0, 64, 6);
    dunya.setBlock(hava, 0, 65, 6);
}
```

## Önce fotoğraf, sonra yıkım
ortam: {"taze": true, "doldur": [["stonebrick", -3, 64, 6, 3, 67, 6], ["air", 0, 64, 6, 0, 65, 6]]}
bravo: Duvar patladı, iki saniye sonra taşı taşına geri geldi.

Kaydı almak ve geri kurmak birer satırdır:

```javascript
dunya.createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile("kale");
dunya.createSchematic().loadFromFile("kale").place(-3, 64, 6);
```

- `loadFromWorld` iki köşe alır ve o andaki blokları kaydeder. Sandık varsa içindekiler de kayda girer.
- `saveToFile` kaydı dünya klasörüne, `mappet/schematics` içine yazar. Sunucu kapansa da durur.
- `place` **en küçük köşeyi** ister: en küçük x, y ve z.

Aşağıdaki script çalışıyor ama geri gelen şey yıkıntı. Çünkü kayıt patlamadan **sonra** alınıyor.

```gorev
Kaydı patlamadan önce al. Sonra `onar` fonksiyonunu tamamla: `kale` kaydını aç ve `-3, 64, 6` köşesine kur.
```

```adimlar
1. `main` içinde `kaydet(c);` satırını patlamanın üstüne taşı.
2. `onar` içine `createSchematic()`, `loadFromFile(AD)` ve `place(-3, 64, 6)` zincirini yaz.
3. **Çalıştır**'a bas. Yeşil çerçeve kaydedilen kutuyu, sarı çerçeve kurulan kutuyu gösterir.
```

```baslangic
var AD = "kale";

function kaydet(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile(AD);
}

function onar(c)
{
}

function main(c)
{
    c.getWorld().explode(0.5, 66, 6.5, 3);
    kaydet(c);

    c.scheduleScript(40, onar);
}
```

```cozum
var AD = "kale";

function kaydet(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile(AD);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile(AD).place(-3, 64, 6);
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, onar);
}
```

```ipucu
`onar` tek satır: `c.getWorld().createSchematic().loadFromFile(AD).place(-3, 64, 6);`
```

```ipucu
`place` kutunun ortasını değil köşesini ister. Köşe, `loadFromWorld` içindeki sayıların en küçükleridir.
```

```denetim
dene("Patlama duvarı yıkıyor", function (d) { d.calistir(); d.olsun(d.say("stonebrick", -3, 64, 6, 3, 67, 6) < 26, "Duvar hiç yıkılmadı. explode satırı dursun."); });
dene("Duvar geri geliyor", function (d) { d.calistir(); d.bekle(45); var n = d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.olsun(n === 26, "Onarımdan sonra duvarda 26 taş olmalı, " + n + " var. Kayıt patlamadan önce mi alınıyor, place köşesi -3, 64, 6 mı?"); });
dene("Fazladan blok yok", function (d) { d.calistir(); d.bekle(45); d.olsun(d.say("stonebrick", -9, 62, 0, 9, 74, 12) === d.say("stonebrick", -3, 64, 6, 3, 67, 6), "Duvarın bir kısmı yanlış yere kuruldu. place, kutunun en küçük köşesini ister: -3, 64, 6."); d.olsun(d.blok(0, 64, 6) === "air", "Kapının yeri açık kalmalı."); });
```

```yanlis
var AD = "kale";

function kaydet(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile(AD);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile(AD).place(-3, 64, 6);
}

function main(c)
{
    c.getWorld().explode(0.5, 66, 6.5, 3);
    kaydet(c);

    c.scheduleScript(40, onar);
}
```

```yanlis
var AD = "kale";

function kaydet(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile(AD);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile("Kale").place(-3, 64, 6);
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, onar);
}
```

```yanlis
var AD = "kale";

function kaydet(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile(AD);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile(AD).place(0, 64, 6);
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, onar);
}
```

```baska
function main(c)
{
    var kayit = c.getWorld().createSchematic().loadFromWorld(3, 67, 6, -3, 64, 6);

    c.getWorld().explode(0.5, 66, 6.5, 3);
    c.scheduleScript(40, function (c2) { kayit.place(-3, 64, 6); });
}
```

Bir tuzak daha: adı yanlış yazarsan `loadFromFile` susar. Hata bir sonraki adımda, `place` satırında çıkar: `NullPointerException`. Bu hatayı görünce önce dosya adına bak.

## Kapıya yığılan moloz
ortam: {"taze": true, "doldur": [["stonebrick", -3, 64, 6, 3, 67, 6], ["air", 0, 64, 6, 0, 65, 6]]}
bravo: Fotoğrafta boş olan yer dünyada da boşaldı.

Fotoğrafta **hava da vardır**: kapının yeri, odanın içi. `place` iki ek bilgi alır ve bunlar havanın kaderini belirler.

| Çağrı | Ne yapar |
|---|---|
| `place(x, y, z)` | Her şeyi koyar, hava dahil. Alan fotoğrafın aynısı olur. |
| `place(x, y, z, true, false)` | Havayı atlar. Eksik taşlar gelir, sonradan konan bloklar durur. |
| `place(x, y, z, false)` | Yalnız **boş** yerleri doldurur. Dolu olana dokunmaz. |

Savaş sırasında oyuncular kapıya kırık taş yığmış. Script duvarı onarıyor ama kapı tıkalı kalıyor.

```gorev
Onarımdan sonra kapı yeniden açık olsun. Yalnız `onar` içindeki `place` çağrısını değiştir.
```

```adimlar
1. **Çalıştır**'a bas. Onarımdan sonra kapıya bak: kırık taşlar yerinde.
2. `place` çağrısının sonundaki iki bilgiyi oku, hangisinin havayı atladığını bul.
3. Çağrıyı düzelt ve yeniden çalıştır.
```

```baslangic
function savas(c)
{
    var moloz = mappet.createBlockState("minecraft:cobblestone", 0);

    c.getWorld().explode(2.5, 67, 6.5, 2);
    c.getWorld().fill(moloz, 0, 64, 6, 0, 65, 6);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile("kale").place(-3, 64, 6, true, false);
}

function main(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile("kale");

    savas(c);
    c.scheduleScript(40, onar);
}
```

```cozum
function savas(c)
{
    var moloz = mappet.createBlockState("minecraft:cobblestone", 0);

    c.getWorld().explode(2.5, 67, 6.5, 2);
    c.getWorld().fill(moloz, 0, 64, 6, 0, 65, 6);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile("kale").place(-3, 64, 6, true, true);
}

function main(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile("kale");

    savas(c);
    c.scheduleScript(40, onar);
}
```

```ipucu
Son bilgi "havayı da koy" demektir. `false` ise fotoğraftaki boşluklar atlanır.
```

```denetim
dene("Moloz temizleniyor", function (d) { d.calistir(); d.bekle(45); d.olsun(d.say("cobblestone", -3, 64, 6, 3, 67, 6) === 0, "Kapıda hâlâ " + d.say("cobblestone", -3, 64, 6, 3, 67, 6) + " kırık taş var. place havayı da koymalı."); });
dene("Duvar eksiksiz", function (d) { d.calistir(); d.bekle(45); d.olsun(d.say("stonebrick", -3, 64, 6, 3, 67, 6) === 26, "Duvarda 26 taş olmalı, " + d.say("stonebrick", -3, 64, 6, 3, 67, 6) + " var."); });
dene("Savaş hâlâ oluyor", function (d) { d.calistir(); d.olsun(d.say("cobblestone", 0, 64, 6, 0, 65, 6) === 2, "Kapıya moloz yığan satır dursun. Yalnız onar değişecek."); });
dene("Duvar eski yerinde, kapı açık", function (d) { d.calistir(); d.bekle(45); var k = d.say("stonebrick", 0, 64, 6, 0, 65, 6), y = d.say("stonebrick", -3, 64, 6, 3, 67, 6), h = d.say("stonebrick", -3, 64, 6, 6, 67, 6); d.olsun(!k && h === y, "Duvar yana kaydı, kapının yeri taşla kapandı. place kaydın alındığı köşeyi ister: x -3, " + "y 64" + ", z 6."); });
```

```yanlis
function savas(c)
{
    var moloz = mappet.createBlockState("minecraft:cobblestone", 0);

    c.getWorld().explode(2.5, 67, 6.5, 2);
    c.getWorld().fill(moloz, 0, 64, 6, 0, 65, 6);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile("kale").place(-3, 64, 6, false, true);
}

function main(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile("kale");

    savas(c);
    c.scheduleScript(40, onar);
}
```

```yanlis
function savas(c)
{
    c.getWorld().explode(2.5, 67, 6.5, 2);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile("kale").place(-3, 64, 6, true, false);
}

function main(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile("kale");

    savas(c);
    c.scheduleScript(40, onar);
}
```

```baska
function savas(c)
{
    var moloz = mappet.createBlockState("minecraft:cobblestone", 0);

    c.getWorld().explode(2.5, 67, 6.5, 2);
    c.getWorld().fill(moloz, 0, 64, 6, 0, 65, 6);
}

function onar(c)
{
    c.getWorld().createSchematic().loadFromFile("kale").place(-3, 64, 6);
}

function main(c)
{
    c.getWorld().createSchematic().loadFromWorld(-3, 64, 6, 3, 67, 6).saveToFile("kale");

    savas(c);
    c.scheduleScript(40, onar);
}
```

## Hava blokları koyulmazsa?

Boş bir arena salonunu kaydettin. Savaşta oyuncular içeriye toprak kuleler dikti. Onarımı `place(x, y, z, true, false)` ile yaptın. Salona girince ne görürsün?

```secenek
- [ ] Salon tertemiz, kuleler gitmiş. :: Kuleleri silecek olan şey hava bloklarıydı. Onları atladın.
- [x] Duvarlar sağlam, toprak kuleler yerinde. :: Doğru. Sonradan konan fazladan bloklar yerinde kalır. Boş salonu geri istiyorsan havayı da koy.
- [ ] Hiçbir şey değişmemiş, script hata vermiş. :: Hata çıkmaz. Eksik taşlar yerine konur, yalnız boşluklar atlanır.
```

## Alttan üste ör
ortam: {"taze": true, "doldur": [["stonebrick", -3, 64, 6, 3, 67, 6], ["air", 0, 64, 6, 0, 65, 6]]}
bravo: Duvar gözünün önünde kat kat yükseldi. Büyük bir kalede de tick başına yalnız bir kat işlenir.

Yirmi sekiz blok tek seferde kurulur, kimse fark etmez. 40 × 30 × 40'lık bir kale ise 48.000 bloktur. `place` onu **tek tickte** yazar ve herkesin oyunu bir an donar.

`place` yarıda durmaz, parça parça da çalışmaz. O yüzden işi kayıtta bölersin: her kat ayrı bir şematik. Kurarken de her katı bir öncekinden biraz sonra koyarsın. Hem sunucu rahatlar hem de duvar yerden yükseliyormuş gibi görünür.

```gorev
Duvarı kat kat kaydet: `kale_64`, `kale_65`, `kale_66`, `kale_67`. `katKur` bir katı kursun, sonra **10 tick** arayla bir üst kata geçsin. Son kattan sonra `Kale onarıldı!` yaz.
```

```adimlar
1. `kaydet` içindeki döngüde her kat için `loadFromWorld(-3, y, 6, 3, y, 6)` çağır, adı `AD + y` olsun.
2. `katKur` içinde `AD + y` dosyasını aç, `-3, y, 6` köşesine kur.
3. Altına `c.scheduleScript(10, ...)` yaz; içinde `katKur(c2, y + 1)` çalışsın.
4. `y` `UST` değerini geçince mesajı yaz ve dur.
```

```baslangic
var AD = "kale_",
    ALT = 64,
    UST = 67;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
    }
}

function katKur(c, y)
{
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, function (c2) { katKur(c2, ALT); });
}
```

```cozum
var AD = "kale_",
    ALT = 64,
    UST = 67;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function katKur(c, y)
{
    if (y > UST)
    {
        c.getSubject().send("§aKale onarıldı!");
        return;
    }

    c.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);
    c.scheduleScript(10, function (c2) { katKur(c2, y + 1); });
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, function (c2) { katKur(c2, ALT); });
}
```

```ipucu
Bir katın iki köşesinde `y` aynıdır: `loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y)`
```

```ipucu
`katKur` önce sınıra bakar: `if (y > UST)` ise mesajı yazar ve `return` eder. Değilse katı kurar ve kendini bir üst kat için sıraya koyar.
```

```denetim
dene("Duvar tamamlanıyor", function (d) { d.calistir(); d.bekle(120); var n = d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.olsun(n === 26, "Sonunda duvarda 26 taş olmalı, " + n + " var."); });
dene("Katlar sırayla geliyor", function (d) { d.calistir(); var t = {}; for (var i = 0; i < 120; i++) { d.bekle(1); for (var y = 64; y <= 67; y++) if (!t[y] && d.say("stonebrick", -3, y, 6, 3, y, 6) === (y < 66 ? 6 : 7)) t[y] = i + 1; } d.olsun(t[64] && t[67], "Katlar tamamlanmadı."); d.olsun(t[65] > t[64] && t[66] > t[65] && t[67] > t[66], "Katlar aynı tickte ya da üstten başlayarak geldi. Her kat bir alttakinden 10 tick sonra kurulmalı."); d.olsun(t[67] - t[66] >= 8, "İki kat arasında " + (t[67] - t[66]) + " tick var, 10 tick bekle."); });
dene("Bitince haber veriyor", function (d) { d.calistir(); d.bekle(45); d.olsun(!d.gordu("kale onarildi"), "Daha ilk katta \"Kale onarıldı!\" yazdı. Mesaj son kattan sonra gelmeli."); d.bekle(80); d.olsun(d.gordu("kale onarildi"), "İş bitince \"Kale onarıldı!\" yazmalı."); });
dene("Duvar eski yerinde, kapı açık", function (d) { d.calistir(); d.bekle(120); var k = d.say("stonebrick", 0, 64, 6, 0, 65, 6), y = d.say("stonebrick", -3, 64, 6, 3, 67, 6), h = d.say("stonebrick", -3, 64, 6, 6, 67, 6); d.olsun(!k && h === y, "Duvar yana kaydı, kapının yeri taşla kapandı. place kaydın alındığı köşeyi ister: x -3, " + "y o kat" + ", z 6."); });
```

```yanlis
var AD = "kale_",
    ALT = 64,
    UST = 67;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function katKur(c, y)
{
    for (; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);
    }

    c.getSubject().send("§aKale onarıldı!");
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, function (c2) { katKur(c2, ALT); });
}
```

```yanlis
var AD = "kale_",
    ALT = 64,
    UST = 67;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function katKur(c, y)
{
    c.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);

    if (y === UST)
    {
        c.getSubject().send("§aKale onarıldı!");
    }

    c.scheduleScript(10, function (c2) { katKur(c2, y + 1); });
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, function (c2) { katKur(c2, ALT); });
}
```

```baska
var AD = "kale_",
    ALT = 64,
    UST = 67;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function kat(c, y)
{
    c.scheduleScript((y - ALT) * 10, function (c2)
    {
        c2.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);

        if (y === UST) c2.getSubject().send("§aKale onarıldı!");
    });
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, function (c2)
    {
        for (var y = ALT; y <= UST; y++) kat(c2, y);
    });
}
```

## Kendini onaran arena
ortam: {"taze": "kod", "doldur": [["stonebrick", -3, 64, 6, 3, 67, 6], ["air", 0, 64, 6, 0, 65, 6]], "defterGoster": true}
bravo: Kaç savaş olursa olsun arena hep ilk gününe dönüyor.

Şimdi parçaları birleştir. Gerçek bir arenada iki şey ters gidebilir:

- **Kayıt ezilir.** Kayıt her savaşta yeniden alınırsa bir gün yıkık arena kaydedilir ve sağlam hali sonsuza kadar kaybolur. Kaydı **bir kez** al, aldığını sunucunun durumlarına yaz. O bilgi kalıcı olmalı.
- **İki savaş üst üste biner.** Onarım sürerken biri yeniden başlatırsa duvar yarım yamalak örülür. Bunun için bir `mesgul` değişkeni yeter. Bu bilgi kalıcı **olmamalı**: sunucu yeniden başlarsa sıradaki işler silinir, `mesgul` durumlarda kalsaydı arena bir daha hiç açılmazdı.

```gorev
`main` bir savaşı başlatıyor. Kaydı yalnız ilk savaşta al (`arena.kayitli`). Arena meşgulken `Arena hazırlanıyor.` yaz ve dur. Onarım bitince `Arena hazır!` yaz ve `mesgul` değişkenini `false` yap.
```

```adimlar
1. `main` başında `mesgul` ise mesajı yaz ve `return` et. Değilse `mesgul = true;` yap.
2. `c.getServer().getStates()` içinde `arena.kayitli` yoksa `kaydet(c)` çağır ve `setNumber("arena.kayitli", 1)` yaz.
3. `katKur` son kattan sonra `mesgul = false;` yapsın ve `Arena hazır!` yazsın.
4. **Çalıştır**'a arka arkaya iki kez bas, sonra onarım bitince bir kez daha bas.
```

```baslangic
var AD = "arena_",
    ALT = 64,
    UST = 67,
    mesgul = false;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function katKur(c, y)
{
    if (y > UST) return;

    c.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);
    c.scheduleScript(10, function (c2) { katKur(c2, y + 1); });
}

function main(c)
{
    kaydet(c);

    c.getWorld().explode(0.5, 66, 6.5, 3);
    c.scheduleScript(60, function (c2) { katKur(c2, ALT); });
}
```

```cozum
var AD = "arena_",
    ALT = 64,
    UST = 67,
    mesgul = false;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function katKur(c, y)
{
    if (y > UST)
    {
        mesgul = false;
        c.getSubject().send("§aArena hazır!");
        return;
    }

    c.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);
    c.scheduleScript(10, function (c2) { katKur(c2, y + 1); });
}

function main(c)
{
    var durum = c.getServer().getStates();

    if (mesgul)
    {
        c.getSubject().send("§eArena hazırlanıyor.");
        return;
    }

    mesgul = true;

    if (!durum.has("arena.kayitli"))
    {
        kaydet(c);
        durum.setNumber("arena.kayitli", 1);
    }

    c.getWorld().explode(0.5, 66, 6.5, 3);
    c.scheduleScript(60, function (c2) { katKur(c2, ALT); });
}
```

```ipucu
Kayıt bölümü: `if (!durum.has("arena.kayitli")) { kaydet(c); durum.setNumber("arena.kayitli", 1); }`
```

```ipucu
`mesgul = false;` satırı `katKur` içindeki `if (y > UST)` bloğuna girer. Başka yere koyarsan onarım bitmeden kapı açılır.
```

```denetim
dene("Arena onarılıyor", function (d) { d.calistir(); d.bekle(130); var n = d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.olsun(n === 26, "Savaştan sonra duvarda 26 taş olmalı, " + n + " var."); d.olsun(d.gordu("arena hazir!"), "Onarım bitince \"Arena hazır!\" yazmalı."); });
dene("Meşgulken ikinci savaş başlamıyor", function (d) { d.calistir(); d.bekle(5); d.calistir(); d.olsun(d.olay("patlama").length === 1, "Onarım bitmeden ikinci patlama oldu. mesgul değişkenine main'in en başında bak."); d.olsun(d.gordu("arena hazirlaniyor"), "İkinci basışta \"Arena hazırlanıyor.\" yazmalı."); });
dene("Kayıt bir kez alınıyor", function (d) { d.calistir(); d.bekle(130); d.koy("air", -3, 64, 6); d.koy("air", -3, 65, 6); d.calistir(); d.olsun(d.olay("patlama").length === 2, "Onarım bitti ama ikinci savaş başlamadı."); d.bekle(130); var n = d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.olsun(n === 26, "İki savaş arasında duvardan iki taş söktüm. İkinci onarımdan sonra " + n + " taş var, 26 olmalı. Kayıt ikinci savaşta yeniden alınıp sağlam hali ezmiş."); });
dene("Üçüncü savaş da oluyor", function (d) { d.calistir(); d.bekle(130); d.temizle(); d.calistir(); d.olsun(d.olay("patlama").length === 1, "Onarım bitti ama yeni savaş başlamıyor. katKur bitince mesgul = false olmalı."); });
```

```yanlis
var AD = "arena_",
    ALT = 64,
    UST = 67,
    mesgul = false;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function katKur(c, y)
{
    if (y > UST)
    {
        mesgul = false;
        c.getSubject().send("§aArena hazır!");
        return;
    }

    c.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);
    c.scheduleScript(10, function (c2) { katKur(c2, y + 1); });
}

function main(c)
{
    if (mesgul)
    {
        c.getSubject().send("§eArena hazırlanıyor.");
        return;
    }

    mesgul = true;
    kaydet(c);

    c.getWorld().explode(0.5, 66, 6.5, 3);
    c.scheduleScript(60, function (c2) { katKur(c2, ALT); });
}
```

```yanlis
var AD = "arena_",
    ALT = 64,
    UST = 67,
    mesgul = false;

function kaydet(c)
{
    for (var y = ALT; y <= UST; y++)
    {
        c.getWorld().createSchematic().loadFromWorld(-3, y, 6, 3, y, 6).saveToFile(AD + y);
    }
}

function katKur(c, y)
{
    if (y > UST)
    {
        c.getSubject().send("§aArena hazır!");
        return;
    }

    c.getWorld().createSchematic().loadFromFile(AD + y).place(-3, y, 6);
    c.scheduleScript(10, function (c2) { katKur(c2, y + 1); });
}

function main(c)
{
    var durum = c.getServer().getStates();

    if (mesgul)
    {
        c.getSubject().send("§eArena hazırlanıyor.");
        return;
    }

    mesgul = true;

    if (!durum.has("arena.kayitli"))
    {
        kaydet(c);
        durum.setNumber("arena.kayitli", 1);
    }

    c.getWorld().explode(0.5, 66, 6.5, 3);
    c.scheduleScript(60, function (c2) { katKur(c2, ALT); });
}
```

## Uzaktaki arena
ortam: {"yuklu": 48, "konum": [0.5, 0.5]}
bravo: Script artık yalan söylemiyor: duvarın gerçekten örüldüğünü görmeden "kuruldu" demiyor.

Arena 200 blok ötede ve orada kimse yok. Minecraft o bölgeyi bellekte tutmaz; bölge **yüklü değildir**. Mappet böyle bir yerde `setBlock`, `fill` ve `removeBlock` çağrılarını sessizce atlar. `getBlock` de hava döndürür. Hata yok, uyarı yok, duvar da yok.

Şematik burada farklıdır: `loadFromWorld` ve `place` bölgeyi kendisi yükler. `fill` kullanıyorsan yazdığını **geri oku**: koyduğun blok orada mı?

```gorev
`fill` sonrasında duvarın bir köşesini oku. Taş oradaysa `Duvar kuruldu.`, değilse `Bölge yüklü değil, yaklaş.` yaz.
```

```adimlar
1. **Çalıştır**'a bas: script "kuruldu" diyor. Oysa 200 blok ötede hiçbir şey yok.
2. `fill` satırının altında `dunya.getBlock(200, 64, 6)` ile köşeyi oku.
3. `isSame(tas)` ile karşılaştır ve doğru mesajı seç.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0);

    dunya.fill(tas, 200, 64, 6, 206, 67, 6);

    p.send("§aDuvar kuruldu.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0);

    dunya.fill(tas, 200, 64, 6, 206, 67, 6);

    if (dunya.getBlock(200, 64, 6).isSame(tas))
    {
        p.send("§aDuvar kuruldu.");
    }
    else
    {
        p.send("§cBölge yüklü değil, yaklaş.");
    }
}
```

```ipucu
Koşul: `if (dunya.getBlock(200, 64, 6).isSame(tas))`
```

```ipucu
Oyuncunun uzaklığını ölçmek yetmez: arenada başka biri varsa bölge yüklüdür. En sağlam soru "koyduğum blok orada mı?" sorusudur.
```

```denetim
dene("Uzaktayken doğruyu söylüyor", function (d) { d.calistir(); d.olsun(!d.gordu("duvar kuruldu"), "Bölge yüklü değildi, duvar örülmedi; ama script \"Duvar kuruldu.\" dedi. Köşedeki bloğu geri oku."); d.olsun(d.gordu("yuklu degil"), "\"Bölge yüklü değil, yaklaş.\" yazmalı."); });
dene("Yakındayken kuruyor", function (d, kod) { d.calistir(); d.olsun(d.say("stonebrick", 200, 64, 6, 206, 67, 6) === 28, "Oyuncu yanındayken duvar örülmeli."); d.olsun(d.gordu("duvar kuruldu") && !d.gordu("yuklu degil"), "Duvar örüldü; yalnız \"Duvar kuruldu.\" yazmalı." + (kod.geciyor(/getBlock\([^;{]*[!=]==?/) ? " getBlock her seferinde yeni bir kutu verir, === ile hiç eşit çıkmaz: isSame ile sor." : "")); }, { konum: [203.5, 0.5] });
dene("Başkası oradaysa da kuruyor", function (d) { d.baskasi("Bekçi", 203, 64, 0); d.calistir(); d.olsun(d.gordu("duvar kuruldu"), "Arenada başka biri vardı, bölge yüklüydü ve duvar örüldü. Kendi uzaklığına değil bloğa bak."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0);

    dunya.fill(tas, 200, 64, 6, 206, 67, 6);

    if (dunya.getBlock(200, 64, 6) !== null)
    {
        p.send("§aDuvar kuruldu.");
    }
    else
    {
        p.send("§cBölge yüklü değil, yaklaş.");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0);

    if (p.getPosition().x < 150)
    {
        p.send("§cBölge yüklü değil, yaklaş.");
        return;
    }

    dunya.fill(tas, 200, 64, 6, 206, 67, 6);
    p.send("§aDuvar kuruldu.");
}
```

```baska
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stonebrick", 0);

    dunya.fill(tas, 200, 64, 6, 206, 67, 6);

    if (dunya.getBlock(206, 67, 6).isAir())
    {
        p.send("§cBölge yüklü değil, yaklaş.");
        return;
    }

    p.send("§aDuvar kuruldu.");
}
```

## Zor hali: yalnız bozulanı koy
ortam: {"taze": true, "doldur": [["stonebrick", -3, 64, 6, 3, 67, 6], ["air", 0, 64, 6, 0, 65, 6]]}
bravo: Sağlam taşlara hiç dokunmadın; sunucu yalnız eksikler kadar çalıştı.

Şematik bütün kutuyu yeniden yazar. 48.000 blokluk kalede yalnız 30 taş kırılmışsa bu boşa iştir. Üstelik sandıkların içi de fotoğraftaki haline döner: ganimet her savaşta yeniden dolar, oyuncular bunu çabuk fark eder.

Elinde kendi listen varsa yalnız **değişen** blokları koyarsın. Liste her bloğun yerini ve sağlam halini tutar. Onarırken dünyaya bakar, aynıysa geçersin.

```gorev
`onar` bozulan blokları bulsun, bir tickte **en çok 4** blok koysun ve bitince `Onarıldı: 9 blok` gibi sayıyı yazsın. Sağlam bloğa `setBlock` çağrılmasın. Sayı, o savaşta kaç blok bozulduysa odur.
```

```adimlar
1. `onar` içinde `kayit` listesini gez; `dunya.getBlock(...)` kayıttakiyle `isSame` değilse o kaydı `isler` listesine ekle.
2. `isle(c, isler, toplam)` bir tickte 4 kayıt alıp koysun.
3. Liste boşalmadıysa `scheduleScript(0, ...)` ile devam etsin, boşaldıysa mesajı yazsın.
```

```baslangic
var DILIM = 4,
    kayit = [];

function kaydet(c)
{
    var dunya = c.getWorld();

    kayit = [];

    for (var y = 64; y <= 67; y++)
    {
        for (var x = -3; x <= 3; x++)
        {
            kayit.push({ x: x, y: y, z: 6, blok: dunya.getBlock(x, y, 6) });
        }
    }
}

function onar(c)
{
    var dunya = c.getWorld();

    for (var i = 0; i < kayit.length; i++)
    {
        var k = kayit[i];

        dunya.setBlock(k.blok, k.x, k.y, k.z);
    }

    c.getSubject().send("§aOnarıldı: " + kayit.length + " blok");
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, onar);
}
```

```cozum
var DILIM = 4,
    kayit = [];

function kaydet(c)
{
    var dunya = c.getWorld();

    kayit = [];

    for (var y = 64; y <= 67; y++)
    {
        for (var x = -3; x <= 3; x++)
        {
            kayit.push({ x: x, y: y, z: 6, blok: dunya.getBlock(x, y, 6) });
        }
    }
}

function isle(c, isler, toplam)
{
    var dunya = c.getWorld();

    for (var i = 0; i < DILIM && isler.length; i++)
    {
        var k = isler.shift();

        dunya.setBlock(k.blok, k.x, k.y, k.z);
    }

    if (isler.length)
    {
        c.scheduleScript(0, function (c2) { isle(c2, isler, toplam); });
        return;
    }

    c.getSubject().send("§aOnarıldı: " + toplam + " blok");
}

function onar(c)
{
    var dunya = c.getWorld(),
        isler = [];

    for (var i = 0; i < kayit.length; i++)
    {
        var k = kayit[i];

        if (!dunya.getBlock(k.x, k.y, k.z).isSame(k.blok)) isler.push(k);
    }

    isle(c, isler, isler.length);
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, onar);
}
```

```ipucu
Karşılaştırma: `if (!dunya.getBlock(k.x, k.y, k.z).isSame(k.blok)) isler.push(k);`
```

```ipucu
Dilimleme "İşi ticklere yay" dersindeki kuyruğun aynısı: `for (var i = 0; i < DILIM && isler.length; i++)`, sonra liste doluysa `scheduleScript(0, ...)`.
```

```ipucu
Toplam sayıyı işe başlamadan al. Kuyruk boşaldıkça `isler.length` küçülür, sonunda 0 yazarsın.
```

```denetim
dene("Duvar tamamlanıyor", function (d) { d.calistir(); d.bekle(70); var n = d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.olsun(n === 26, "Duvarda 26 taş olmalı, " + n + " var."); });
dene("Sağlam bloğa dokunmuyor", function (d, kod) { d.calistir(); var e = 26 - d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.bekle(70); d.olsun(d.olay("blok").length === e, e + " taş bozulmuştu ama " + d.olay("blok").length + " blok yazıldı. Yalnız değişen blokları koy." + (kod.geciyor(/getBlock\([^;{]*[!=]==?/) ? " getBlock her seferinde yeni bir kutu verir, === ile hiç eşit çıkmaz: isSame ile sor." : "")); });
dene("Bir tickte en çok 4 blok", function (d) { d.calistir(); d.bekle(70); d.olsun(d.enCokBlok() <= 4, "Bir tickte " + d.enCokBlok() + " blok kondu, sınır 4."); });
dene("Doğru sayıyı yazıyor", function (d) { d.calistir(); var e = 26 - d.say("stonebrick", -3, 64, 6, 3, 67, 6); d.bekle(70); d.olsun(d.gordu("onarildi: " + e + " blok"), "\"Onarıldı: " + e + " blok\" yazmalı, sohbette \"" + (d.sohbet().slice(-1)[0] || "") + "\" yazıyor."); d.olsun(d.sohbet().length === 1, "Mesaj bir kez, iş bitince yazılmalı."); });
```

```yanlis
var DILIM = 4,
    kayit = [];

function kaydet(c)
{
    var dunya = c.getWorld();

    kayit = [];

    for (var y = 64; y <= 67; y++)
    {
        for (var x = -3; x <= 3; x++)
        {
            kayit.push({ x: x, y: y, z: 6, blok: dunya.getBlock(x, y, 6) });
        }
    }
}

function onar(c)
{
    var dunya = c.getWorld(),
        sayi = 0;

    for (var i = 0; i < kayit.length; i++)
    {
        var k = kayit[i];

        if (!dunya.getBlock(k.x, k.y, k.z).isSame(k.blok))
        {
            dunya.setBlock(k.blok, k.x, k.y, k.z);
            sayi++;
        }
    }

    c.getSubject().send("§aOnarıldı: " + sayi + " blok");
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, onar);
}
```

```yanlis
var DILIM = 4,
    kayit = [];

function kaydet(c)
{
    var dunya = c.getWorld();

    kayit = [];

    for (var y = 64; y <= 67; y++)
    {
        for (var x = -3; x <= 3; x++)
        {
            kayit.push({ x: x, y: y, z: 6, blok: dunya.getBlock(x, y, 6) });
        }
    }
}

function isle(c, isler)
{
    var dunya = c.getWorld();

    for (var i = 0; i < DILIM && isler.length; i++)
    {
        var k = isler.shift();

        dunya.setBlock(k.blok, k.x, k.y, k.z);
    }

    if (isler.length)
    {
        c.scheduleScript(0, function (c2) { isle(c2, isler); });
        return;
    }

    c.getSubject().send("§aOnarıldı: " + isler.length + " blok");
}

function onar(c)
{
    var dunya = c.getWorld(),
        isler = [];

    for (var i = 0; i < kayit.length; i++)
    {
        var k = kayit[i];

        if (!dunya.getBlock(k.x, k.y, k.z).isSame(k.blok)) isler.push(k);
    }

    isle(c, isler);
}

function main(c)
{
    kaydet(c);
    c.getWorld().explode(0.5, 66, 6.5, 3);

    c.scheduleScript(40, onar);
}
```

`kayit` bellekte durur; sunucu yeniden başlayınca boşalır. Kalıcı olması gerekiyorsa sağlam hali şematik olarak sakla, bu listeyi açılışta yeniden kur.

## Kendi oyununda yap

```liste
- Küçük bir duvar ör. F3 ekranından iki çapraz köşesinin blok koordinatını yaz (**Block** satırı) :: Oyuncunun durduğu yer ondalıklıdır; şematik tam sayılı blok koordinatı ister.
- `kaydet` fonksiyonunu bir kez çalıştır, sonra dünya klasöründe `mappet/schematics` içine bak :: Dosya yoksa kayıt yazılamamıştır; `saveToFile` bunu söylemez.
- Duvarı elinle yık, `onar` fonksiyonunu çalıştır :: Duvar kaydedildiği yere döner. Kaydı boş arenada al: kutunun içindeki yaratıklar da kopyalanabilir.
- Büyük bir yapıda önce tek katı, sonra kat kat kurmayı dene :: Tek seferde kurarken takılma hissedersen kat başına bekleme koy.
- İçinde ganimet sandığı varsa sandığı kutunun dışında bırak :: Yoksa her onarım sandığı yeniden doldurur.
```

## Son

- Kayıt, alındığı anın fotoğrafıdır: yıkımdan **önce** ve **bir kez** al.
- `place` havayı da koyar; atlarsan fazladan bloklar kalır.
- Büyük yapıyı katlara böl, katları ticklere yay.
- Yüklü olmayan bölgede `fill` susar. Koyduğun bloğu geri oku.

Blokları toplu yönetmeyi öğrendin. Sıradaki derste oyuncunun gözünden bir **ışın** çıkaracak, nereye baktığını blok blok bulacaksın.
