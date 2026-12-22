# Örnek: Dört taş

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](dort-tas-2.md) · [sonraki](dort-tas-4.md)

## Kod (devam)

```javascript
// Pulu atar, düştüğü karenin sırasını döner; sütun doluysa -1
function at(t, sutun, kim)
{
    for (var y = BOY - 1; y >= 0; y--)
    {
        var i = y * EN + sutun;

        if (t[i] === 0) { t[i] = kim; return i; }
    }

    return -1;
}

// Dört karelik bütün diziler bir kez hazırlanır
var DIZI = (function ()
{
    var yon = [[1, 0], [0, 1], [1, 1], [1, -1]], s = [];

    for (var y = 0; y < BOY; y++) for (var x = 0; x < EN; x++) for (var k = 0; k < 4; k++)
    {
        var ex = x + yon[k][0] * 3, ey = y + yon[k][1] * 3;

        if (ex < 0 || ex >= EN || ey < 0 || ey >= BOY) continue;

        var d = [];

        for (var n = 0; n < 4; n++) d.push((y + yon[k][1] * n) * EN + x + yon[k][0] * n);

        s.push(d);
    }

    return s;
})();

// Rakip için artı, oyuncu için eksi puan. Dörtlü varsa çok büyük sayı.
function degerle(t)
{
    var puan = 0, agirlik = [0, 1, 6, 40, 100000];

    for (var i = 0; i < DIZI.length; i++)
    {
        var d = DIZI[i], bir = 0, iki = 0;

        for (var n = 0; n < 4; n++)
        {
            if (t[d[n]] === 1) bir++;
            else if (t[d[n]] === 2) iki++;
        }

        if (bir === 0) puan += agirlik[iki];
        else if (iki === 0) puan -= agirlik[bir];
    }

    return puan;
}
```
