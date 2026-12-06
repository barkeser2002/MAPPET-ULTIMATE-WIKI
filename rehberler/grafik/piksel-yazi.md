# Rehber: Piksel yazı ve piksel resim

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](piksel-yazi-2.md)

`text` yazıyı büyütemez. Büyük rakam ya da küçük ikon gerektiğinde şekil, dizgi satırlarıyla tarif edilip dikdörtgenlerle çizilir.

Rakam tablosu (3x5 piksel):

```javascript
var DIGITS = {
    "0": ["111", "101", "101", "101", "111"],
    "1": ["010", "110", "010", "010", "111"],
    "2": ["111", "001", "111", "100", "111"]
    // ... 9'a kadar
};
```

Genel çizici, `X` olan hücreleri boyar:

```javascript
function pixelArt(g, rows, color, ox, oy, s)
{
    for (var r = 0; r < rows.length; r++)
    {
        var row = rows[r];
        var x = 0;

        while (x < row.length)
        {
            if (row.charAt(x) !== "X") { x++; continue; }

            var x2 = x;

            while (x2 < row.length && row.charAt(x2) === "X") x2++;

            g.rect(ox + x * s, oy + r * s, (x2 - x) * s, s, color);
            x = x2;
        }
    }
}

var GOZ = [
    "..XXXX..",
    ".X....X.",
    "X..XX..X",
    ".X....X.",
    "..XXXX.."
];

pixelArt(g, GOZ, 0xffffd600, 20, 20, 3);   // her hücre 3 piksel
```

Önemli ayrıntı: yan yana dolu hücreler tek dikdörtgende birleştirilir (`x2` döngüsü). Her hücreye ayrı `rect` çizmek paketi büyütür; birleştirme çizim sayısını yarıdan fazla düşürür.

`2048.js` içindeki `drawNumber` aynı fikri rakamlara uygular ve basamak sayısına göre ölçeği seçer: tek basamak 4, üç basamağa kadar 3, daha uzunu 2 piksel. Sayı karoya her zaman sığar.

Kullanıldığı yerler:

- `2048.js`: karo üstündeki büyük sayılar ve logo.
- `amasyalikoordinat.js`: panel süslemesi.
- `amasyalisakinelleme.js`: `eyeArt` ile sarı göz simgesi.
