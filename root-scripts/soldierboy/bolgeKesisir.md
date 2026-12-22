# soldierboy.js — bolgeKesisir() (satır 1149)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BINA YIKIMI (/fill ile silindirik yikim + krater)
// ---------------------------------------------------------------------
function bolgeKesisir(x1, x2, z)
{
    for (var i = 0; i < AYAR.korumaBolgeleri.length; i++)
    {
        var b = AYAR.korumaBolgeleri[i];
        var bx1 = Math.min(b[0], b[2]), bx2 = Math.max(b[0], b[2]), bz1 = Math.min(b[1], b[3]), bz2 = Math.max(b[1], b[3]);

        if (z >= bz1 && z <= bz2 && x2 >= bx1 && x1 <= bx2) return true;
    }

    return false;
}
```
