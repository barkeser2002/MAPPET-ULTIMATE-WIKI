# doom.js — modDegistir() (satır 3097)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function modDegistir(c, p)
{
    var r = rtAl(p);
    var w = p.getWorld();
    var q = govde(p);

    if (modAcik(p) && donguCanli(r))
    {
        durdur(c, p, r);
        efekt(w, "mod_kapa", q);
        p.send(CFG.onek + "Mod \u00a7ckapandi\u00a77.");

        return false;
    }

    var r2 = baslat(c, p);

    try { FX.kalan = CFG.fxButce; fxModAc(p, r2, w); } catch (e1) { hataYaz("fx", e1); }

    cember(w, RENK.yesil, nokta(q.x, q.y - 0.8, q.z), YATAY_U, YATAY_V, 1.4, 24, 0);
    kure(w, RENK.turkuaz, q, 1.2, 20);
    efekt(w, "mod_ac", q);
    p.send(CFG.onek + "Mod \u00a7aacildi\u00a77.");

    return true;
}
```
