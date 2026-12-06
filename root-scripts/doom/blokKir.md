# doom.js — blokKir() (satır 3065)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Isinin carptigi blogu parcalar; geri gelmesi icin siraya yazar
function blokKir(r, w, b)
{
    if (!CFG.isinBlokKir) return false;

    try
    {
        var st = w.getBlock(b.x, b.y, b.z);

        if (st.isAir()) return false;

        var id = String(st.getBlockId());

        for (var i = 0; i < CFG.isinKirma.length; i++)
        {
            if (CFG.isinKirma[i] === id) return false;
        }

        // Sandik, firin gibi icinde veri tutan bloklara dokunma
        if (w.hasTileEntity(b.x, b.y, b.z)) return false;

        w.removeBlock(b.x, b.y, b.z);

        if (CFG.isinOnarSn > 0) r.kirik.push({ w: w, x: b.x, y: b.y, z: b.z, st: st, t: r.t + CFG.isinOnarSn * 20 });

        par(w, "largesmoke", b.x + 0.5, b.y + 0.5, b.z + 0.5, 3, 0.25, 0.25, 0.25, 0.02);
        par(w, "lava", b.x + 0.5, b.y + 0.5, b.z + 0.5, 1, 0.2, 0.2, 0.2, 0);

        return true;
    }
    catch (err) { return false; }
}
```
