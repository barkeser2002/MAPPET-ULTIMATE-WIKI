# thanosay.js — impact() (satır 334)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](impact-2.md)

```javascript
function impact(c, cf, M, pl, P, directEntity)
{
    var w = pl.getWorld();
    var uid = M.uid;
    var list = w.getEntities(P.x, P.y, P.z, cf.brad);
    var hit = 0;
    var i;

    // vanilla patlama (ses, parcacik, istege bagli arazi hasari)
    if (cf.patlama > 0)
    {
        try { w.explode(pl, P.x, P.y, P.z, cf.patlama, false, cf.arazi); }
        catch (e) {}
    }

    for (i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (String(e.getUniqueId()) === uid || !livingOk(e, cf)) continue;

        var ep = e.getPosition();
        var dx = ep.x - P.x, dy = ep.y + 1 - P.y, dz = ep.z - P.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var f = clamp(1 - d / cf.brad, 0, 1);
        var direct = directEntity && String(e.getUniqueId()) === String(directEntity.getUniqueId());
        var dmg = direct ? cf.hasar : cf.hasar * (0.25 + 0.5 * f);

        if (cf.hasar > 0)
        {
            try { e.damageAs(pl, dmg); } catch (e1) { try { e.damage(dmg); } catch (e2) {} }
        }

        var hd = Math.sqrt(dx * dx + dz * dz) || 1;
        var k = 0.6 + 2.4 * f;

        try { e.setMotion(dx / hd * k, 0.5 + 1.0 * f, dz / hd * k); } catch (e3) {}

        hit++;
    }

    // gorsel: kor edici patlama ve duman
    w.spawnParticles(ptype("hugeexplosion"), true, P.x, P.y, P.z, 3, 1.5, 1.0, 1.5, 0);
    w.spawnParticles(ptype("largeexplode"), true, P.x, P.y, P.z, 12, cf.brad * 0.25, 1.5, cf.brad * 0.25, 0);
    w.spawnParticles(ptype("largesmoke"), true, P.x, P.y + 1, P.z, 90, cf.brad * 0.3, 2.0, cf.brad * 0.3, 0.05);
    w.spawnParticles(ptype("cloud"), true, P.x, P.y + 1, P.z, 80, cf.brad * 0.3, 1.5, cf.brad * 0.3, 0.2);
```
