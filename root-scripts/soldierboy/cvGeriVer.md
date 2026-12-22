# soldierboy.js — cvGeriVer() (satır 451)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function cvGeriVer(c, lad)
{
    var h = cevrimici(c, lad);
    var log = dget(c, "cv.log", []);
    var yeni = [];

    for (var i = 0; i < log.length; i++) if (lc(log[i].n) !== lad) yeni.push(log[i]);

    dset(c, "cv.log", yeni);

    if (h === null || h === undefined)
    {
        ST(c).setNumber("cv.geri." + lad, 1);

        return true;
    }

    cvUygula(c, h);

    return true;
}
```
