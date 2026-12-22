# Girdiyi denetle
slug: girdiyi-denetle
seviye: orta
bolum: Sohbet komutları
sure: 5
simge: bucket
ozet: Yazıyı sayıya çevir, saçma değerleri yakala, oyuncuya doğru kullanımı göster.
hedef: "!ver elma çok", "!ver elma -5" ve "!ver" yazan oyuncuya doğru cevabı vereceksin.

`!ver elma 3` komutunda üçüncü kelime **yazıdır**. `"3" + 1` sonucu 4 değil `"31"` eder. Önce çevirmek gerekir:

```javascript
parseInt("3", 10)       // 3
parseInt("3 tane", 10)  // 3, baştaki sayıyı alır
parseInt("çok", 10)     // NaN
```

`10`, "onluk sayı sistemi" demektir, hep yaz. **NaN** ise "sayı değil" (Not a Number) demektir ve tuhaf bir huyu vardır: kendisine bile eşit değildir. `x === NaN` **her zaman false** verir. Sormanın yolu `isNaN(x)`.

## Sayıya çevir
bravo: Bozuk girdi scripti durdurmadı, varsayılan devreye girdi.

```gorev
`sayiOku(yazi, varsayilan)` yazıyı tam sayıya çevirsin. Sayı değilse `varsayilan` değerini versin.
```

```baslangic
function sayiOku(yazi, varsayilan)
{
    var n = yazi;

    return n;
}

function main(c)
{
    var p = c.getSubject();

    p.send("3 artı 1: " + (sayiOku("3", 1) + 1));
    p.send("çok: " + sayiOku("çok", 1));
}
```

```cozum
function sayiOku(yazi, varsayilan)
{
    var n = parseInt(yazi, 10);

    if (isNaN(n)) return varsayilan;

    return n;
}

function main(c)
{
    var p = c.getSubject();

    p.send("3 artı 1: " + (sayiOku("3", 1) + 1));
    p.send("çok: " + sayiOku("çok", 1));
}
```

```baska
function sayiOku(yazi, varsayilan)
{
    var n = parseInt(yazi, 10);

    return isNaN(n) ? varsayilan : n;
}

function main(c)
{
    c.getSubject().send("" + sayiOku("3", 1));
}
```

```yanlis
function sayiOku(yazi, varsayilan)
{
    var n = parseInt(yazi, 10);

    if (n === NaN) return varsayilan;

    return n;
}

function main(c) { }
```

```ipucu
Çeviren emir: `var n = parseInt(yazi, 10);`
```

```ipucu
`if (isNaN(n)) return varsayilan;`
```

```denetim
dene("\"3\" sayıya dönüyor", function (d) {
  var s = d.fonk("sayiOku", "3", 1);
  d.olsun(s === 3, "sayiOku(\"3\", 1) cevabı " + (typeof s === "string" ? "hâlâ yazı: \"" + s + "\"" : s) + ".");
});
dene("Sayı değilse varsayılan geliyor", function (d) {
  ["çok", "", undefined].forEach(function (y) {
    var s = d.fonk("sayiOku", y, 7);
    d.olsun(s === 7, (y === undefined ? "Hiç yazılmamış" : "\"" + y + "\"") + " için cevap " + s + " oldu, varsayılan 7 gelmeliydi. NaN'ı isNaN ile sor.");
  });
});
dene("0 varsayılana dönüşmüyor", function (d) { var s = d.fonk("sayiOku", "0", 7); d.olsun(s === 0, "\"0\" geçerli bir sayı ama cevap " + s + " oldu."); });
```

## Alt ve üst sınır
bravo: Eksi sayı da bin tane de kapıdan dönüyor.

Sayı olması yetmez. `!ver elma -5` ne demek? `!ver elma 100000` sunucuyu eşyayla doldurur. Her girdinin bir **alt** ve bir **üst** sınırı vardır.

Kural şudur: oyuncudan gelen her değer için "en kötü ne yazabilir?" diye sor.

```gorev
`adetHatasi(n)` geçersiz adet için bir **uyarı yazısı** versin, geçerliyse `null` versin. Geçerli aralık 1 ile 64 arası, ikisi de dahil.
```

```baslangic
function adetHatasi(n)
{
    return null;
}

function main(c)
{
    var p = c.getSubject(),
        dene = [5, 0, 65];

    for (var i = 0; i < dene.length; i++)
    {
        p.send(dene[i] + ": " + (adetHatasi(dene[i]) || "§auygun"));
    }
}
```

```cozum
function adetHatasi(n)
{
    if (n < 1) return "§cEn az 1 isteyebilirsin.";
    if (n > 64) return "§cEn çok 64 isteyebilirsin.";

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        dene = [5, 0, 65];

    for (var i = 0; i < dene.length; i++)
    {
        p.send(dene[i] + ": " + (adetHatasi(dene[i]) || "§auygun"));
    }
}
```

```ipucu
İki `if`, ikisi de `return "..."` ile biter. Hiçbirine girmezse en alttaki `return null;` çalışır.
```

```denetim
dene("1 ve 64 geçerli", function (d) {
  [1, 30, 64].forEach(function (n) { var s = d.fonk("adetHatasi", n); d.olsun(s === null, n + " geçerli bir adet ama cevap \"" + duz(s) + "\" oldu."); });
});
dene("0, eksi ve 65 geçersiz", function (d) {
  [0, -5, 65, 100000].forEach(function (n) { var s = d.fonk("adetHatasi", n); d.olsun(typeof s === "string" && s.length > 0, n + " için uyarı yazısı gelmedi."); });
});
```

## Komutun tamamı
ortam: {"tetik": "sohbet", "mesaj": "!ver elma 3"}
bravo: Beş yanlış yazımın beşine de doğru cevap veriyorsun. Oyuncu komutu kendisi öğrenir.

İyi bir komut yanlış kullanıldığında **doğrusunu gösterir**. Denetimler hep aynı sırayla gelir: bilgi eksik mi, ad geçerli mi, sayı geçerli mi. Hepsi geçerse iş yapılır.

```gorev
Üç bekçiyi yaz:
1. Ürün adı hiç yazılmadıysa: `Kullanım: !ver <eşya> <adet>`
2. Ürün tabloda yoksa: `Böyle bir eşya yok`
3. Adet geçersizse `adetHatasi` ne derse o.

Adet yazılmazsa 1 sayılsın.
```

```baslangic
var ESYA = { elma: "minecraft:apple", ekmek: "minecraft:bread" };

function adetHatasi(n)
{
    if (isNaN(n)) return "§cAdet bir sayı olmalı.";
    if (n < 1) return "§cEn az 1 isteyebilirsin.";
    if (n > 64) return "§cEn çok 64 isteyebilirsin.";

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message") || "").trim().split(/\s+/);

    if (parca[0].toLowerCase() !== "!ver") return;

    c.cancel();

    var id = ESYA[parca[1]],
        adet = parseInt(parca[2], 10);

    p.giveItem(mappet.createItem(id, adet));
    p.send("§a" + adet + " tane " + parca[1] + " verildi.");
}
```

```cozum
var ESYA = { elma: "minecraft:apple", ekmek: "minecraft:bread" };

function adetHatasi(n)
{
    if (isNaN(n)) return "§cAdet bir sayı olmalı.";
    if (n < 1) return "§cEn az 1 isteyebilirsin.";
    if (n > 64) return "§cEn çok 64 isteyebilirsin.";

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message") || "").trim().split(/\s+/);

    if (parca[0].toLowerCase() !== "!ver") return;

    c.cancel();

    if (parca.length < 2)
    {
        p.send("§eKullanım: !ver <eşya> <adet>");
        return;
    }

    var id = ESYA[parca[1]],
        adet = parca.length > 2 ? parseInt(parca[2], 10) : 1;

    if (!id)
    {
        p.send("§cBöyle bir eşya yok: " + parca[1]);
        return;
    }

    var hata = adetHatasi(adet);

    if (hata)
    {
        p.send(hata);
        return;
    }

    p.giveItem(mappet.createItem(id, adet));
    p.send("§a" + adet + " tane " + parca[1] + " verildi.");
}
```

```ipucu
Kaç kelime yazıldığını `parca.length` söyler. Yalnızca `!ver` yazıldıysa 1'dir.
```

```ipucu
Adet yazılmadıysa 1: `var adet = parca.length > 2 ? parseInt(parca[2], 10) : 1;` Bu satır "2'den çok kelime varsa çevir, yoksa 1" diye okunur.
```

```ipucu
Üçüncü bekçi: `var hata = adetHatasi(adet);` sonra `if (hata) { p.send(hata); return; }`
```

```denetim
dene("Doğru komut çalışıyor", function (d) { d.yaz("!ver elma 3"); d.olsun(d.esya("apple") === 3, "!ver elma 3 yazınca " + d.esya("apple") + " elma geldi."); });
dene("Adet yazılmazsa 1", function (d) { d.yaz("!ver ekmek"); d.olsun(d.esya("bread") === 1, "!ver ekmek yazınca " + d.esya("bread") + " ekmek geldi, 1 gelmeliydi."); });
dene("Eksik komut kullanımı gösteriyor", function (d) { d.yaz("!ver"); d.olsun(d.gordu("kullanim"), "Yalnız !ver yazınca \"" + d.sonMesaj() + "\" yazdı."); });
dene("Olmayan eşya söyleniyor", function (d) { d.yaz("!ver ejderha 1"); d.olsun(d.gordu(/yok/) && !d.esya(), "!ver ejderha 1 yazınca \"" + d.sonMesaj() + "\" yazdı."); });
dene("Saçma adetler dönüyor", function (d) {
  ["çok", "-5", "0", "999"].forEach(function (a) { d.temizle(); d.yaz("!ver elma " + a); d.olsun(!d.esya() && d.sohbet().length === 1, "!ver elma " + a + " yazınca eşya verildi ya da uyarı gelmedi."); });
});
dene("Her yanlışa tek cevap", function (d) {
  d.yaz("!ver"); d.olsun(d.sohbet().length === 1, "Yalnız !ver yazınca " + d.sohbet().length + " mesaj geldi, 1 gelmeliydi. Uyarıdan sonra return ile bitir.");
  d.temizle(); d.yaz("!ver ejderha 1"); d.olsun(d.sohbet().length === 1, "!ver ejderha 1 yazınca " + d.sohbet().length + " mesaj geldi, 1 gelmeliydi. Uyarıdan sonra return ile bitir.");
});
```

## Son

- `parseInt(yazi, 10)`, ardından `isNaN` denetimi.
- Her sayının alt ve üst sınırı var.
- Yanlış kullanana doğrusunu göster.

Oyundaki kural: bu komutu herkes yazabilir. Eşya veren bir komutta **kimin** yazdığını da denetlemek gerekir; zor seviyede bir konu buna ayrıldı. O zamana kadar böyle komutları açık sunucuya koyma.
