# doom.js — cubukTemizle() (satır 2267)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Envanterdeki tum yetenek esyalarini siler (hotbar, ana envanter, sol el)
function cubukTemizle(p)
{
    var inv = p.getInventory();
    var n = 41;

    try { n = Math.min(41, inv.size()); } catch (err) { n = 41; }

    for (var s = 0; s < n; s++)
    {
        var x = inv.getStack(s), id = esyaYet(x);

        if (id && id !== "#cekirdek") inv.removeStack(s);
    }
}
```
