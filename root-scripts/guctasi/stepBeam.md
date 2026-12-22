# guctasi.js — stepBeam() (satır 474)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](stepBeam-2.md)

```javascript
function stepBeam(c, st, cf, pl, P, uid, set)
{
    if (P.bm <= 0) return;

    P.bm--;
    P.t++;

    var w = pl.getWorld();
    var a = aimAt(pl, cf);
    var len = a.kind === "block" ? a.dist : cf.menzil;
    var ox = a.ex + a.lx * 0.9, oy = a.ey + a.ly * 0.9 - 0.25, oz = a.ez + a.lz * 0.9;
    var ex = a.ex + a.lx * len, ey = a.ey + a.ly * len, ez = a.ez + a.lz * len;
    var i;

    // isin cizimi
    var n = Math.floor(len / 1.5);

    for (i = 1; i <= n; i++)
    {
        var d = i * 1.5;

        w.spawnParticles(ptype(PURPLE), true, ox + a.lx * d, oy + a.ly * d, oz + a.lz * d, 2, 0.12, 0.12, 0.12, 0.01);

        if (i % 2 === 0) w.spawnParticles(ptype("witchMagic"), true, ox + a.lx * d, oy + a.ly * d, oz + a.lz * d, 1, 0.05, 0.05, 0.05, 0);
    }

    w.spawnParticles(ptype("largeexplode"), true, ox, oy, oz, 1, 0, 0, 0, 0);
    w.spawnParticles(ptype(PURPLE), true, ex, ey, ez, 14, 0.5, 0.5, 0.5, 0.1);

    // hasar
    if (P.t % 2 === 0)
    {
        var seen = {};

        for (var s = 0; s <= len; s += 3)
        {
            var list = w.getEntities(ox + a.lx * s, oy + a.ly * s, oz + a.lz * s, 3.6);

            for (i = 0; i < list.size(); i++)
            {
                var e = list.get(i);
                var key = String(e.getUniqueId());

                if (seen[key] || !livingOk(e, cf, uid)) continue;

                seen[key] = true;

                var ep = e.getPosition();
```
