# doom.js — cubukDenetle() (satır 2350)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Cubuk butunlugu: yetenek esyasi yerinden oynadiysa (envantere tasindi, birakildi) duzeltir
function cubukDenetle(p, r)
{
    var inv = p.getInventory(), bozuk = false;

    for (var s = 0; s < 9; s++)
    {
        var beklenen = CUBUK[cubukSira(r.cubukSec + s - CUBUK_ORTA)];

        if (esyaYet(inv.getStack(s)) !== beklenen) { bozuk = true; break; }
    }

    for (var k = 9; k < 41; k++)
    {
        var x = null;

        try { x = inv.getStack(k); } catch (err) { break; }

        var id = esyaYet(x);

        if (id && id !== "#cekirdek") inv.removeStack(k);
    }

    if (bozuk) cubukKur(p, r, true);
}
```
