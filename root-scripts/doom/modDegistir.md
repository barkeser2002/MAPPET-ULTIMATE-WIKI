# doom.js — modDegistir() (satır 1008)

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
        ses(w, "block.piston.contract", q, 0.8, 0.6);
        ses(w, "block.fire.extinguish", q, 0.5, 0.7);
        p.send(CFG.onek + "Mod \u00a7ckapandi\u00a77.");

        return false;
    }

    baslat(c, p);
    cember(w, RENK.yesil, nokta(q.x, q.y - 0.8, q.z), YATAY_U, YATAY_V, 1.4, 24, 0);
    kure(w, RENK.turkuaz, q, 1.2, 20);
    ses(w, "block.enchantment_table.use", q, 1.0, 0.7);
    ses(w, "entity.illusion_illager.prepare_mirror", q, 0.7, 1.3);
    p.send(CFG.onek + "Mod \u00a7aacildi\u00a77.");

    return true;
}
```
