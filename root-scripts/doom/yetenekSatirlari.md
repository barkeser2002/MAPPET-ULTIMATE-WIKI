# doom.js — yetenekSatirlari() (satır 762)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetenekSatirlari(r)
{
    var yari = Math.floor(CFG.hudGenislik / 2);
    var s = [];

    for (var i = 0; i < YET.length; i += 2)
    {
        var sol = hucre(r, YET[i]);

        if (i + 1 < YET.length) sol += bosluk(yari - genislik(sol)) + hucre(r, YET[i + 1]);

        s.push(sol);
    }

    return s;
}
```
