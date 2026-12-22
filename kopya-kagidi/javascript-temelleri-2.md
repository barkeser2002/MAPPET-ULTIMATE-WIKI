# Kopya kâğıdı: JavaScript temelleri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](javascript-temelleri.md) · [sonraki](javascript-temelleri-3.md)

## Karar ve tekrar

```javascript
if (can <= 0)
{
    p.send("Öldün");
}
else if (can < 5)
{
    p.send("Az kaldı");
}
else
{
    p.send("İyi durumda");
}

for (var i = 0; i < 3; i++) p.send("Tur " + i);       // Tur 0, Tur 1, Tur 2

var n = 3;

while (n > 0) { p.send(String(n)); n--; }             // 3, 2, 1
```

`break` döngüden çıkar, `continue` o turu atlayıp sonrakine geçer. `while` ile süre beklenmez: [hata avı H3](../calismalar/hata-avi/bekleyen-while.md).

Tek değeri birçok seçenekle karşılaştırırken:

```javascript
switch (son)
{
    case "ac": kapiAc(c); break;
    case "kapat": kapiKapat(c); break;
    default: p.send("Bilinmeyen buton");
}
```

`break` unutulursa sonraki seçenek de çalışır.

## Fonksiyon

```javascript
function hasarHesapla(guc, zirh)
{
    if (zirh >= 20) return 1;           // return fonksiyonu bitirir

    return guc - zirh / 2;
}

var h = hasarHesapla(10, 4);            // 8
```

- Verilmeyen argüman `undefined` gelir. `return` yazmayan fonksiyon da `undefined` verir.
- Fonksiyon içinde `var` ile açılan değişken yalnızca orada yaşar. Dosyanın en üstündeki değişken bütün oyuncularda ortaktır ([hata avı H6](../calismalar/hata-avi/ortak-degisken.md)).
- Fonksiyon değer olarak da geçirilir: `c.scheduleScript(20, function (c2) { ... })`.
