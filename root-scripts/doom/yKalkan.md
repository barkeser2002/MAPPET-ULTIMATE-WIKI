# doom.js — yKalkan() (satır 2133)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yKalkan(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();
    var m = govde(p);

    if (r.kalkan)
    {
        kalkanKapat(p, r);
        bekle(r, y);
        ses(w, "block.glass.hit", m, 0.6, 0.7);

        return;
    }

    if (!hazir(p, r, y)) return;

    harca(r, y.tur, y.bedel);
    r.kalkan = true;
    r.kalkanT = r.t;
    iksirVer(p, "resistance", 40, 3);       // Direnc IV = %80 az hasar

    kure(w, RENK.yesil, m, CFG.kalkanYaricap, 36);
    ses(w, "block.end_portal_frame.fill", m, 0.9, 0.6);
    ses(w, "item.shield.block", m, 0.5, 0.6);
}
```
