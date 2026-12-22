# Şartları birleştir: ve, ya da, değil
slug: sartlari-birlestir
seviye: kolay
bolum: Kodun dili
sure: 5
simge: redstone_torch
ozet: Yalnız gece ve eğilirken görünmez yapan bir güç. İki soruyu tek cümlede sormak.
hedef: Birden çok şartı tek cümlede kuracak, "yok" durumunu hata almadan yakalayacaksın.

Geçen derste bir `if` tek soru sordu. Gerçek kurallar çoğu zaman iki parçalıdır: "gece **ve** eğiliyorsan", "canın az **ya da** açsan", "elinde meşale **yoksa**". Bu üç küçük kelimenin kodda birer işareti var: `&&`, `||`, `!`.

Dersin sonunda karanlıkta eğilince görünmez yapan bir gücün olacak.

## İkisi birden: &&
bravo: İki soru, tek if. İkisi de doğruysa içeri girer.
ortam: {"kontrol": ["egil", "gece"]}

`&&` işareti "ve" demektir. **İki taraf da** doğruysa cevap doğrudur, biri bile yanlışsa cevap yanlıştır.

```javascript
if (p.getHp() < 10 && p.isSneaking())
{
    p.send("Yaralı ve saklanıyorsun.");
}
```

Gece olup olmadığını dünyanın saatinden anlarız. Saat 0 sabahtır, 24000'de gün biter ve yeniden başlar. Kabaca 13000 ile 23000 arası karanlıktır. `% 24000` kaçıncı günde olursan ol "bugünün saatini" verir; şimdilik kalıp olarak al.

```gorev
Kod şimdi yalnız eğilmeye bakıyor. Aynı `if` satırına saati de ekle: oyuncu **eğiliyorsa ve** saat **13000'den büyükse** mesaj gelsin. Oyunun altındaki **Eğil** ve **Gece** kutularıyla dört durumu da dene.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var saat = c.getWorld().getTime() % 24000;

    if (p.isSneaking())
    {
        p.send("§8Gölgelere karıştın");
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var saat = c.getWorld().getTime() % 24000;

    if (p.isSneaking() && saat > 13000)
    {
        p.send("§8Gölgelere karıştın");
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var saat = c.getWorld().getTime() % 24000;

    if (p.isSneaking())
    {
        if (saat > 13000)
        {
            p.send("§8Gölgelere karıştın");
        }
    }
}
```

```ipucu
İlk soru zaten var. Parantezin içine, onun sağına `&&` yaz ve ikinci soruyu ekle.
```

```ipucu
`if (p.isSneaking() && saat > 13000)`
```

```denetim
dene("Gece eğilen mesajı görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("golgelere"), "Gece ve eğilirken mesaj gelmedi.");
}, { egil: true, zaman: 18000 });
dene("Gündüz eğilen görmüyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("golgelere"), "Gündüz de mesaj geldi. && ile saat sorusunu ekle.");
}, { egil: true, zaman: 6000 });
dene("Gece ayakta duran görmüyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("golgelere"), "Eğilmeyen oyuncuya da mesaj geldi. İki soru da doğru olmalı.");
}, { egil: false, zaman: 18000 });
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var saat = c.getWorld().getTime() % 24000;

    if (p.isSneaking() || saat > 13000)
    {
        p.send("§8Gölgelere karıştın");
    }
}
```

## Biri yeter: ||
bravo: Her taraf tek başına tam bir soru. Hatanın en sık yapıldığı yer burasıydı.
ortam: {"can": 20, "aclik": 4, "kontrol": ["can", "aclik"]}

`||` işareti "ya da" demektir. İki taraftan **biri** doğruysa yeter. (Klavyede Alt Gr ve `<` tuşu.)

Konuşurken "canı ya da açlığı 5'ten azsa" deriz ve soruyu bir kez söyleriz. Kodda bu olmaz: **her taraf tam bir soru** olmalı.

```javascript
if (p.getHp() || p.getHunger() < 5)        // yanlış: sol taraf soru değil
if (p.getHp() < 5 || p.getHunger() < 5)    // doğru
```

İlkinde sol taraf yalnızca bir sayıdır. JavaScript 0 dışındaki her sayıyı "doğru" sayar; o yüzden uyarı canı 20 olana da gelir. Hata mesajı çıkmaz, script sessizce yanlış çalışır.

```gorev
Uyarı herkese geliyor. Yalnız canı **5'ten az ya da** açlığı **5'ten az** olana gelsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (p.getHp() || p.getHunger() < 5)
    {
        p.send("§cKendine dikkat et!");
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (p.getHp() < 5 || p.getHunger() < 5)
    {
        p.send("§cKendine dikkat et!");
    }
}
```

```ipucu
Sol tarafta karşılaştırma eksik. `p.getHp()` tek başına "kaç canı var" der, soru sormaz.
```

```denetim
dene("Canı da açlığı da iyi olana uyarı gelmiyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("dikkat"), "Can 20, açlık 20 iken de uyarı geldi. Sol taraf da bir soru olmalı: p.getHp() < 5");
}, { can: 20, aclik: 20 });
dene("Canı az olana geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("dikkat"), "Can 3 iken uyarı gelmedi.");
}, { can: 3, aclik: 20 });
dene("Aç olana geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("dikkat"), "Açlık 4 iken uyarı gelmedi. && değil || kullan.");
}, { can: 20, aclik: 4 });
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (p.getHp() < 5 && p.getHunger() < 5)
    {
        p.send("§cKendine dikkat et!");
    }
}
```

## Değil: ! ve boş sayılanlar

`!` cevabı ters çevirir: doğruyu yanlış, yanlışı doğru yapar.

```javascript
if (!p.isSneaking())  { p.send("Eğilmiyorsun."); }
```

`if` soru yerine düz bir değer de alabilir. O zaman "bu kutu dolu mu" diye bakar. Dört değer **boş** sayılır:

| Değer | Nerede çıkar |
| --- | --- |
| `0` | Hiç puanı olmayan oyuncu |
| `""` | İçi boş yazı |
| `null` | Mappet "böyle biri yok" dediğinde |
| `undefined` | Hiç doldurulmamış kutu |

Bunların dışındaki her şey doludur; `"0"` yazısı bile.

Puanı `0` olan bir oyuncuda şu satır ne yazar?

```javascript
var puan = 0;

if (!puan) { p.send("Puanın yok."); }
else       { p.send("Puanın var."); }
```

```secenek
- [x] Puanın yok. :: 0 boş sayılır, ! onu doğruya çevirir ve if çalışır.
- [ ] Puanın var. :: 0 boş sayıldığı için !0 doğrudur; else kısmına inilmez.
- [ ] Hata verir. :: if her türlü değeri kabul eder, hata çıkmaz.
```

## Soldaki yeterse sağa bakılmaz
bravo: Sıra önemli: önce "var mı", sonra "ne yapıyor".
ortam: {"tetik": "konsol"}

Bilgisayar `&&` ve `||` işaretlerini soldan sağa okur ve cevap belli olur olmaz **durur**:

- `yanlış && ...` : sağ taraf ne olursa olsun cevap yanlış. Sağa hiç bakılmaz.
- `doğru || ...` : cevap şimdiden doğru. Sağa hiç bakılmaz.

Her scriptin kapısındaki bekçi bunun üstünde durur:

```javascript
if (!p || !p.isPlayer()) return;
```

`p` yoksa `!p` doğrudur, iş orada biter ve `p.isPlayer()` hiç sorulmaz. Sorulsaydı "olmayan şeyin noktası" hatası çıkardı.

```gorev
Bu script konsoldan çalışınca hata veriyor, çünkü iki soru ters sırada. Düzelt.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p.isPlayer() || !p) return;

    p.send("§aHoş geldin!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("§aHoş geldin!");
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer())
    {
        p.send("§aHoş geldin!");
    }
}
```

```ipucu
Önce "p var mı" sorulmalı. `!p` sola, `!p.isPlayer()` sağa.
```

```denetim
dene("Konsoldan çalışınca hata çıkmıyor", function (d) { d.konsol(); });
dene("Oyuncuya mesaj geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("hos geldin"), "Oyuncuya mesaj gelmedi. Bekçi onu da çeviriyor olabilir.");
});
dene("Bir ineğe mesaj gitmiyor", function (d) {
  d.varlikla("cow");
  d.olsun(d.olay("sohbet").length === 0, "Oyuncu olmayan biri için de mesaj yollandı. p.isPlayer() sorusunu silme.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p && !p.isPlayer()) return;

    p.send("§aHoş geldin!");
}
```

## Uzun şarta ad ver
bravo: Kod artık cümle gibi okunuyor: "gizlenebilirse görünmez yap".
ortam: {"kontrol": ["egil", "gece"]}

Şart uzayınca `if` satırı okunmaz olur. Cevabı bir kutuya koyup kutuya **sorunun adını** ver:

```javascript
var gece = saat > 13000 && saat < 23000;
```

`gece` kutusunda artık doğru ya da yanlış durur; `if (gece)` diye sorulur.

Görünmezlik bir iksirdir. Dört bilgi alır: iksir, kaç tick süreceği, gücü (0 birinci seviye), parçacık görünsün mü.

```javascript
p.applyPotion(mappet.getPotion("minecraft:invisibility"), 100, 0, false);
```

```gorev
`gizlenebilir` adlı kutuyu doldur: **gece ve eğiliyor**. Doğruysa görünmezlik ver, değilse yalnız aşağıdaki yazı görünsün.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var saat = c.getWorld().getTime() % 24000;
    var gece = saat > 13000 && saat < 23000;

    p.applyPotion(mappet.getPotion("minecraft:invisibility"), 100, 0, false);
    p.sendActionBar("§cGece olmalı ve eğilmelisin");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var saat = c.getWorld().getTime() % 24000;
    var gece = saat > 13000 && saat < 23000;
    var gizlenebilir = gece && p.isSneaking();

    if (gizlenebilir)
    {
        p.applyPotion(mappet.getPotion("minecraft:invisibility"), 100, 0, false);
        p.sendActionBar("§7Gölgelere karıştın");
    }
    else
    {
        p.sendActionBar("§cGece olmalı ve eğilmelisin");
    }
}
```

```ipucu
`var gizlenebilir = gece && p.isSneaking();`
```

```ipucu
Sonra `if (gizlenebilir) { ... } else { ... }`. İksir satırı ilk bloğa, uyarı satırı ikinciye.
```

```denetim
dene("Gece eğilen görünmez oluyor", function (d) {
  d.calistir();
  d.olsun(d.ben.iksir.invisibility, "Gece ve eğilirken görünmezlik verilmedi.");
  d.olsun(!d.aksiyon().some(function (m) { return sade(m).indexOf("gece olmali") >= 0; }), "Görünmez oldu ama uyarı da geldi. Uyarı else bloğunda olmalı.");
}, { egil: true, zaman: 18000 });
dene("Gündüz eğilen uyarı görüyor", function (d) {
  d.calistir();
  d.olsun(!d.ben.iksir.invisibility, "Gündüz de görünmez oldu.");
  d.olsun(d.ekranda("gece olmali"), "Uyarı gelmedi.");
}, { egil: true, zaman: 6000 });
dene("Gece ayakta duran görünmez olmuyor", function (d) {
  d.calistir();
  d.olsun(!d.ben.iksir.invisibility, "Eğilmeden de görünmez oldu.");
}, { egil: false, zaman: 18000 });
dene("Sabaha karşı, saat 23500'de çalışmıyor", function (d) {
  d.calistir();
  d.olsun(!d.ben.iksir.invisibility, "23000'den sonra gece sayılmaz.");
}, { egil: true, zaman: 23500 });
```

## Zor hali: parantezle grupla
bravo: Üç kural, tek cümle. Parantez olmadan başka bir anlama gelirdi.
ortam: {"yagmur": true, "elde": "torch", "kontrol": ["egil", "gece", "yagmur"]}

`&&` işareti `||` işaretinden **önce** işlenir, matematikte çarpmanın toplamadan önce yapılması gibi. İstediğin bu değilse parantez koy:

```javascript
gece || yagmur && egilen       // gece  ya da  (yağmurda eğilen)
(gece || yagmur) && egilen     // (gece ya da yağmur)  ve  eğilen
```

Emin olmadığın her yerde parantez kullan. Fazla parantezin zararı yoktur.

İşine yarayacak iki emir: `c.getWorld().isRaining()` yağmur yağıyorsa doğrudur; `p.getMainItem().getItem().getId()` eldeki eşyanın kimliğini verir.

```gorev
Kuralı genişlet: **gece ya da yağmur** varken eğilen gizlenebilsin. Ama elinde **meşale** (`minecraft:torch`) varsa hiç gizlenemesin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var saat = c.getWorld().getTime() % 24000;
    var gece = saat > 13000 && saat < 23000;
    var yagmur = c.getWorld().isRaining();
    var mesale = p.getMainItem().getItem().getId() === "minecraft:torch";
    var gizlenebilir = gece && p.isSneaking();

    if (gizlenebilir)
    {
        p.applyPotion(mappet.getPotion("minecraft:invisibility"), 100, 0, false);
        p.sendActionBar("§7Gölgelere karıştın");
    }
    else
    {
        p.sendActionBar("§cBurada saklanamazsın");
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var saat = c.getWorld().getTime() % 24000;
    var gece = saat > 13000 && saat < 23000;
    var yagmur = c.getWorld().isRaining();
    var mesale = p.getMainItem().getItem().getId() === "minecraft:torch";
    var gizlenebilir = (gece || yagmur) && p.isSneaking() && !mesale;

    if (gizlenebilir)
    {
        p.applyPotion(mappet.getPotion("minecraft:invisibility"), 100, 0, false);
        p.sendActionBar("§7Gölgelere karıştın");
    }
    else
    {
        p.sendActionBar("§cBurada saklanamazsın");
    }
}
```

```ipucu
Yalnız bir satır değişecek: `var gizlenebilir = ...`
```

```ipucu
Üç parça var: `(gece || yagmur)`, `p.isSneaking()` ve `!mesale`. Aralarına `&&` koy.
```

```denetim
dene("Yağmurda, gündüz eğilen gizleniyor", function (d) {
  d.calistir();
  d.olsun(d.ben.iksir.invisibility, "Yağmur yağarken gündüz gizlenemedi.");
}, { egil: true, zaman: 6000, yagmur: true, elde: "stick" });
dene("Gece ayakta duran gizlenmiyor", function (d) {
  d.calistir();
  d.olsun(!d.ben.iksir.invisibility, "Gece eğilmeden de gizlendi. (gece || yagmur) parantez içinde mi?");
}, { egil: false, zaman: 18000, yagmur: false, elde: "stick" });
dene("Elinde meşale olan gizlenemiyor", function (d) {
  d.calistir();
  d.olsun(!d.ben.iksir.invisibility, "Meşaleyle de gizlendi. Sona && !mesale ekle.");
}, { egil: true, zaman: 18000, yagmur: false, elde: "torch" });
dene("Güneşli günde eğilen gizlenemiyor", function (d) {
  d.calistir();
  d.olsun(!d.ben.iksir.invisibility, "Gündüz, yağmur yokken de gizlendi.");
}, { egil: true, zaman: 6000, yagmur: false, elde: "stick" });
dene("Yağmursuz gecede de gizleniyor", function (d) {
  d.calistir();
  d.olsun(d.ben.iksir.invisibility, "Gece, yağmur yokken eğilen gizlenemedi. Gece tek başına da yetmeli: gece || yagmur");
}, { egil: true, zaman: 18000, yagmur: false, elde: "stick" });
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var saat = c.getWorld().getTime() % 24000;
    var gece = saat > 13000 && saat < 23000;
    var yagmur = c.getWorld().isRaining();
    var mesale = p.getMainItem().getItem().getId() === "minecraft:torch";

    if (gece || yagmur && p.isSneaking() && !mesale)
    {
        p.applyPotion(mappet.getPotion("minecraft:invisibility"), 100, 0, false);
    }
}
```

## Son

- `&&` ikisi de, `||` biri yeter, `!` tersi.
- Her taraf tek başına tam bir soru olmalı.
- `0`, `""`, `null`, `undefined` boş sayılır.
- Önce "var mı" sorulur, sonra "ne yapıyor". Soldaki yeterse sağa bakılmaz.
- Uzun şarta ad ver, karışık şarta parantez koy.
