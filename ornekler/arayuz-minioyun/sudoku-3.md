# Örnek: Sudoku

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](sudoku-2.md) · [sonraki](sudoku-4.md)

## Kod (devam)

```javascript
// 0-8 sırasını üçlü grupları bozmadan karıştırır: kurallar bozulmaz
function sira()
{
    var g = karistir([0, 1, 2]), s = [];

    for (var i = 0; i < 3; i++)
    {
        var ic = karistir([0, 1, 2]);

        for (var k = 0; k < 3; k++) s.push(g[i] * 3 + ic[k]);
    }

    return s;
}

// Geçerli bir taban tahtanın satır, sütun ve rakamları karıştırılır, sonra kareler boşaltılır
function yeniOyun()
{
    var satir = sira(), sutun = sira(), rakam = karistir([1, 2, 3, 4, 5, 6, 7, 8, 9]), t = [], yerler = [], sabit = [], i;

    for (i = 0; i < 81; i++)
    {
        var y = satir[Math.floor(i / 9)], x = sutun[i % 9];

        t.push(rakam[(y * 3 + Math.floor(y / 3) + x) % 9]);
        yerler.push(i);
    }

    karistir(yerler);

    for (i = 0; i < BOS; i++) t[yerler[i]] = 0;
    for (i = 0; i < 81; i++) sabit.push(t[i] !== 0 ? 1 : 0);

    return { t: t, sabit: sabit, sec: yerler[0], bitti: false, sure: 0, bas: Date.now() };
}

// Aynı satır, sütun ya da 3x3 kutuda aynı rakam var mı
function cakisir(t, i)
{
    var y = Math.floor(i / 9), x = i % 9;

    if (t[i] === 0) return false;

    for (var k = 0; k < 81; k++)
    {
        var ky = Math.floor(k / 9), kx = k % 9;

        if (k === i || t[k] !== t[i]) continue;
        if (ky === y || kx === x || (Math.floor(ky / 3) === Math.floor(y / 3) && Math.floor(kx / 3) === Math.floor(x / 3))) return true;
    }

    return false;
}
```
