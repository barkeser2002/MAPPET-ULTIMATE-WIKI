# spawnpelerin.js — zcAdim() (satır 911)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](zcAdim-2.md)

```javascript
// zincirle \u00e7ekilen hedef
function zcAdim(c, p, w, rec, now, tt, ayar, st)
{
    var h = null;

    try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

    if (h === null || h === undefined) return false;

    var hp = 1;

    try { hp = Number(h.getHp()); } catch (e1) { }

    var el = (now - rec.t0) / 1000;

    if (hp <= 0 || el > 0.7 + 2.0)
    {
        try { h.unlockPosition(); } catch (e2) { }

        return false;
    }

    var g = govdeKonum(p);
    var tx = g.x + g.f[0] * 2.0, ty = g.y, tz = g.z + g.f[2] * 2.0;
    var hpos = h.getPosition();

    if (!rec.c && el < 0.7)
    {
        var nx = hpos.x + (tx - hpos.x) * 0.4, ny = hpos.y + (ty - hpos.y) * 0.4, nz = hpos.z + (tz - hpos.z) * 0.4;

        try { h.lockPosition(nx, ny, nz); if (!h.isPlayer()) h.setPosition(nx, ny, nz); } catch (e3) { }

        var dist = Math.sqrt(Math.pow(tx - nx, 2) + Math.pow(tz - nz, 2));

        if (dist < 0.9) rec.c = 1;
    }

    if (!rec.c && el >= 0.7) rec.c = 1;

    if (rec.c === 1)
    {
        rec.c = 2;

        var v = hasarVer(p, h, AYAR.hasarZincir[ayar.dmg], ayar);

        istat(st, "lt_st_hasar", v);
        efektVer(h, "slowness", 50, 3);
        ses(w, "minecraft:entity.iron_golem.hurt", hpos.x, hpos.y, hpos.z, 0.9, 0.6);
        par(w, "crit", hpos.x, hpos.y + 1, hpos.z, 16, 0.4, 0.5, 0.4, 0.5);
        par(w, "explode", hpos.x, hpos.y + 1, hpos.z, 1, 0, 0, 0, 0.0);
    }

    // zincir \u00e7izgisi + g\u00f6vdeyi saran halkalar
    var hh = h.getPosition();

    zincirCiz(w, elKonum(p), [hh.x, hh.y + 1.1, hh.z], tt, rec.c ? 0.1 : 0.35);
```
