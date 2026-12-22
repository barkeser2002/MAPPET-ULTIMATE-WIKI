# kaosparcalama.js — fazGirisi() (satır 740)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  FAZ G\u0130R\u0130\u015eLER\u0130
// ---------------------------------------------------------------------
function fazGirisi(c, p, h, w, rec, ph, now)
{
    var pos = h.getPosition();

    if (ph === 1)
    {
        if (rec.gizle) efektVer(h, "invisibility", 400, 0);

        ses(w, "minecraft:entity.wither.ambient", pos.x, pos.y, pos.z, 0.9, 0.5);
        ses(w, "minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 0.5, 1.8);
    }
    else if (ph === 2)
    {
        ses(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.5, 0.6);
        ses(w, "minecraft:entity.lightning.thunder", pos.x, pos.y, pos.z, 0.6, 0.6);
    }
    else if (ph === 3)
    {
        carpma(w, rec, h);

        if (rec.son === 1)
        {
            try { h.damage(1000000); } catch (e1) { try { h.setHp(0); } catch (e2) { } }
        }
        else if (rec.son === 2) toparla(rec, now);
    }
    else if (ph === 4)
    {
        ses(w, "minecraft:entity.evocation_illager.prepare_summon", pos.x, pos.y, pos.z, 0.8, 1.5);
        ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.7, 1.6);
    }
}
```
