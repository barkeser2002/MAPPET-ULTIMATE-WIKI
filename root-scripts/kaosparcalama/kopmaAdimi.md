# kaosparcalama.js — kopmaAdimi() (satır 839)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KOPMA ADIMI: z\u0131rh k\u0131r\u0131lmas\u0131, ac\u0131, sesler
// ---------------------------------------------------------------------
function kopmaAdimi(p, h, w, rec, now, tt, k)
{
    var pos = h.getPosition();
    var i;

    // z\u0131rh par\u00e7alar\u0131 teker teker kopar
    for (i = 0; i < ZIRH.length; i++)
    {
        if (!(rec.ab & (1 << i)) && k >= ZIRH[i][3])
        {
            rec.ab |= (1 << i);
            zirhKir(w, h, rec, ZIRH[i]);
        }
    }

    // ac\u0131 hasar\u0131 (\u00f6ld\u00fcrmez)
    if (rec.aci && now - rec.sdmg >= 1000)
    {
        rec.sdmg = now;

        var hp = 0;

        try { hp = Number(h.getHp()); } catch (e1) { }

        var d = Math.min(AYAR.aciHasar, Math.max(0, hp - 1));

        if (d > 0) { try { h.damage(d); } catch (e2) { } }
    }

    if (tt % 14 === 0)
    {
        ses(w, "minecraft:entity.player.hurt", pos.x, pos.y, pos.z, 0.9, rnd(0.5, 0.8));

        if (Math.random() < 0.4) ses(w, "minecraft:entity.wither.hurt", pos.x, pos.y, pos.z, 0.6, rnd(0.5, 0.9));
    }

    if (tt % 20 === 0) ses(w, "minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.5, 0.6 + k * 0.6);
}
```
