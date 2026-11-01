# satranc.js — sahTehdit() (satır 167)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahTehdit(tahta, renk)
{
    var sahPos = -1;
    for (var i = 0; i < 64; i++)
        if (tahta[i] === renk + "S") { sahPos = i; break; }
    if (sahPos === -1) return false;
    var diger = renk === "B" ? "S" : "B";
    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "" || tahta[i].charAt(0) !== diger) continue;
        var h = hamleListesi(tahta, i, -1);
        for (var j = 0; j < h.length; j++)
            if (h[j] === sahPos) return true;
    }
    return false;
}
```
