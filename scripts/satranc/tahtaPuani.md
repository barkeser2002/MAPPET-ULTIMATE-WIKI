# satranc.js — tahtaPuani() (satır 212)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function tahtaPuani(tahta)
{
    var puan = 0;
    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "") continue;
        var renk = tahta[i].charAt(0);
        var tip = tahta[i].charAt(1);
        var guc = tasGucPuani(tip);
        // merkez bonusu
        var r = row(i), c = col(i);
        var merkez = (3 - Math.abs(r - 3.5)) + (3 - Math.abs(c - 3.5));
        guc += merkez;
        if (renk === "S") puan += guc;
        else puan -= guc;
    }
    return puan;
}
```
