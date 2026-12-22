# thanosay.js — drawMoon() (satır 262)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ay'i parcacik kuresi olarak cizer
function drawMoon(w, cf, M, glow)
{
    var r = M.r;
    var n = Math.min(SPH.length, cf.kalite);
    var cloud = ptype("cloud");
    var i;

    // yuzey: her tick farkli bir dilim (donen yuzey hissi)
    var off = (M.t * 7) % SPH.length;

    for (i = 0; i < n; i++)
    {
        var s = SPH[(off + i * Math.floor(SPH.length / n)) % SPH.length];
        var wob = M.t * 0.07;
        var cx = Math.cos(wob), sx = Math.sin(wob);
        var px = s[0] * cx - s[2] * sx, pz = s[0] * sx + s[2] * cx;

        w.spawnParticles(cloud, true, M.x + px * r, M.y + s[1] * r, M.z + pz * r, 1, 0, 0, 0, 0);
    }

    // parlak benekler ve koyu kraterler
    if (M.t % 2 === 0)
    {
        for (i = 0; i < 3; i++)
        {
            var q = SPH[(M.t * 13 + i * 31) % SPH.length];

            w.spawnParticles(ptype("endRod"), true, M.x + q[0] * r, M.y + q[1] * r, M.z + q[2] * r, 1, 0, 0, 0, 0);
        }

        var k = SPH[(M.t * 5) % SPH.length];

        w.spawnParticles(ptype("smoke"), true, M.x + k[0] * r, M.y + k[1] * r, M.z + k[2] * r, 2, 0.15, 0.15, 0.15, 0);
    }

    // hacim (ic yogunluk)
    if (M.t % 3 === 0) w.spawnParticles(cloud, true, M.x, M.y, M.z, 8, r * 0.45, r * 0.45, r * 0.45, 0);

    if (glow) w.spawnParticles(ptype("endRod"), true, M.x, M.y, M.z, 6, r * 0.8, r * 0.8, r * 0.8, 0.02);
}
```
