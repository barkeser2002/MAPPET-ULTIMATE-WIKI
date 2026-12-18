# doom.js — yKalkan() (satır 4227)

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
        efekt(w, "kalkan_vurus", m, 0.7, 0.6);

        return;
    }

    if (!hazir(p, r, y)) return;

    harca(r, y.tur, y.bedel);
    r.kalkan = true;
    r.kalkanT = r.t;
    iksirVer(p, "resistance", 40, 3);       // Direnc IV = %80 az hasar

    kure(w, RENK.yesil, m, CFG.kalkanYaricap, 36);
    efekt(w, "kalkan_ac", m);
    dongu(p, r, "kalkan_dongu", 0.5);
}
```
