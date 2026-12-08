# doom.js — bakilan() (satır 1700)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bakilan vurulabilir varlik: once tam isabet, sonra bakis dogrusuna en yakin olan
function bakilan(p, r, menzil)
{
    try
    {
        var rt = p.rayTrace(menzil);

        if (rt && rt.isEntity())
        {
            var tam = rt.getEntity();

            if (tam && hedefMi(p, r, tam)) return tam;
        }
    }
    catch (err) {}

    var g = gozKonum(p), l = bakis(p), w = p.getWorld();
    var bt = blokIz(w, g, l, menzil);
    var liste = varlikIz(p, r, w, g, l, bt ? bt.t : menzil, 0.9);

    return liste.length > 0 ? liste[0].e : null;
}
```
