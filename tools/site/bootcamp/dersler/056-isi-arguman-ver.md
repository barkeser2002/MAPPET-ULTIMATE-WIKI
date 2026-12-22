# İşi argüman olarak ver
slug: isi-arguman-ver
seviye: zor
bolum: Temiz kod
sure: 5
simge: chest_minecart
ozet: Fonksiyonu bir bilgi gibi başka fonksiyona ver; döngüyü bir kez yaz, yüz işte kullan.
hedef: "Herkese şunu yap" ve "şunu üç kez yap" diyen genel araçlar yazacaksın.

Şu iki işe bak: herkese mesaj gönder, herkese elma ver. İkisinde de aynı döngüyü yazarsın, yalnız **ortadaki satır** farklıdır.

Geçen derste değişen parçayı bilgi yaptık: yazı, sayı. Peki değişen parça bir **iş** ise? JavaScript'te fonksiyon da bir değerdir. Kutuya konur, başka fonksiyona verilir:

```javascript
herkese(c, function (p) { p.send("Merhaba"); });
```

Bunu zaten yaptın: `c.scheduleScript(20, function ...)`, `liste.filter(function ...)`. Bugün o araçları kendin yazacaksın.

## Parantez farkı

`iyilestir(p)` adında bir fonksiyonun var. Onu iki saniye sonra çalıştırmak istiyorsun. Hangisi doğru?

```secenek
- [ ] `c.scheduleScript(40, iyilestir(p));` :: Parantez "şimdi çalıştır" demektir. Fonksiyon hemen çalışır ve zamanlayıcıya onun cevabı (undefined) verilir. Mappet de "Given object is null" der.
- [x] `c.scheduleScript(40, function (c2) { iyilestir(p); });` :: Doğru. Zamanlayıcıya bir fonksiyon verdin; içindeki parantez ancak o çalışınca işler.
- [ ] `c.scheduleScript(40, "iyilestir(p)");` :: Yazı verirsen Mappet o adda bir fonksiyon arar. Adı "iyilestir(p)" olan bir fonksiyon yok.
```

## Herkese yap
ortam: {"oyuncular": ["Ece", "Kaan", "Deniz"]}
bravo: Döngü bir yerde, işler başka yerde. Üçüncü iş için döngü yazmayacaksın.

`is` adındaki kutuda bir fonksiyon var. Onu çalıştırmak için adının sonuna parantez koyarsın: `is(p)`.

```gorev
`herkese(c, is)` sunucudaki her oyuncu için `is(oyuncu)` çalıştırsın. `main` içindeki iki iş hazır.
```

```baslangic
function herkese(c, is)
{
    var liste = c.getServer().getAllPlayers();

}

function main(c)
{
    herkese(c, function (p)
    {
        p.send("§eEtkinlik başladı!");
    });

    herkese(c, function (p)
    {
        p.giveItem(mappet.createItem("minecraft:apple", 2));
    });
}
```

```cozum
function herkese(c, is)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        is(liste.get(i));
    }
}

function main(c)
{
    herkese(c, function (p)
    {
        p.send("§eEtkinlik başladı!");
    });

    herkese(c, function (p)
    {
        p.giveItem(mappet.createItem("minecraft:apple", 2));
    });
}
```

```baska
function herkese(c, is)
{
    Java.from(c.getServer().getAllPlayers()).forEach(function (p) { is(p); });
}

function main(c)
{
    herkese(c, function (p) { p.send("§eEtkinlik başladı!"); });
    herkese(c, function (p) { p.giveItem(mappet.createItem("minecraft:apple", 2)); });
}
```

```ipucu
Döngünün içinde tek satır var: `is(liste.get(i));`
```

```denetim
dene("Herkes mesajı görüyor", function (d) { var ece = d.baskasi("Ece"), kaan = d.baskasi("Kaan"); d.calistir(); d.olsun(d.gordu("etkinlik basladi") && d.gordu("etkinlik basladi", ece) && d.gordu("etkinlik basladi", kaan), "Üç oyuncunun üçü de mesajı görmeli."); });
dene("Herkes elma alıyor", function (d) { d.baskasi("Ece"); d.calistir(); d.olsun(d.olay("esya").length === 2, "İki oyuncu var, " + d.olay("esya").length + " kez eşya verildi."); }, { oyuncular: [] });
dene("Başka işle de çalışıyor", function (d) { d.baskasi("Ece"); var n = 0; d.fonk("herkese", { getServer: function () { return d.ortam.sunucu; } }, function (p) { if (p && p.isPlayer()) n++; }); d.olsun(n === 2, "herkese verilen işi " + n + " oyuncu için çalıştırdı, 2 olmalı. İçine mesajı ya da elmayı yazma; is(...) çağır."); }, { oyuncular: [] });
```

## Kaç kez, ne arayla
bravo: Bu araç zor seviyenin geri kalanında elinin altında olacak.

İki işi daha birleştirelim: kendini kuran döngü ve verilen iş. `tekrarla(c, kez, ara, is)` işi `kez` defa, `ara` tick arayla yapsın. İş kaçıncı turda olduğunu da bilsin: `is(c, 0)`, `is(c, 1)`...

İlk tur hemen çalışır. Kuruş ise içeriden olduğu için **bir eksik** yazılır; ilk kuruş dışarıdan yapılır. İkisini de doğru yapan kısa yol: `adim` fonksiyonuna sırayı ver, ilk turda `ara`, sonrakilerde `ara - 1` kullan.

```gorev
`adim` içindeki iki boşluğu doldur: işi çalıştır, bitmediyse kendini yeniden kur.
```

```baslangic
function tekrarla(c, kez, ara, is)
{
    function adim(c, sira)
    {
        // 1. işi çalıştır: is(c, sira)

        // 2. sıradaki tur kaldıysa kur: ilk turda ara, sonra ara - 1 tick
    }

    adim(c, 0);
}

function main(c)
{
    tekrarla(c, 3, 10, function (c, sira)
    {
        c.getSubject().send("§eTur " + (sira + 1));
    });
}
```

```cozum
function tekrarla(c, kez, ara, is)
{
    function adim(c, sira)
    {
        is(c, sira);

        if (sira + 1 < kez)
        {
            c.scheduleScript(sira === 0 ? ara : ara - 1, function (c2)
            {
                adim(c2, sira + 1);
            });
        }
    }

    adim(c, 0);
}

function main(c)
{
    tekrarla(c, 3, 10, function (c, sira)
    {
        c.getSubject().send("§eTur " + (sira + 1));
    });
}
```

```ipucu
Kaç tur kaldı: `sira + 1 < kez` doğruysa bir tur daha var.
```

```ipucu
Kuruş: `c.scheduleScript(sira === 0 ? ara : ara - 1, function (c2) { adim(c2, sira + 1); });`
```

```denetim
dene("Üç tur, sonra duruyor", function (d) { d.calistir(); d.bekle(100); d.olsun(d.sohbet().map(duz).join() === "Tur 1,Tur 2,Tur 3", "Gelen: " + (d.sohbet().map(duz).join(", ") || "hiçbir şey")); });
dene("Turlar 10 tick arayla", function (d) { d.calistir(); d.bekle(100); var t = d.olay("sohbet").map(function (e) { return e.tick; }); d.olsun(t.length === 3 && t[1] - t[0] === 10 && t[2] - t[1] === 10, "Turların tickleri: " + t.join(", ") + ". Aralar 10 olmalı."); });
dene("Başka sayıyla da çalışıyor", function (d) { var n = 0; d.fonk("tekrarla", d.ortam.olay(d.oyuncu), 5, 4, function () { n++; }); d.bekle(40); d.olsun(n === 5, "5 kez istenince " + n + " kez çalıştı. Sayıları kez ve ara bilgisinden al."); });
```

## Son

- Fonksiyon da bir değerdir: parantezsiz ver, parantezle çalıştır.
- Döngüyü araca koy, işi dışarıdan al: `herkese(c, is)`.
- `tekrarla(c, kez, ara, is)` zamana yayılan her işin iskeletidir.

Böyle araçları ayrı bir scriptte toplamak istersen: Mappet'te bir scriptin ayarındaki "library" listesine başka bir scripti eklersen onun fonksiyonları da hazır gelir.
