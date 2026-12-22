# thanosay.js — stepMoon() (satır 509)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](stepMoon-2.md)

```javascript
// Bir ayi bir tick ilerletir. Dondurdugu deger: true = devam, false = bitti
function stepMoon(c, cf, M, pl)
{
    var w = pl.getWorld();
    var i;

    if (M.ph === "pull")
    {
        M.t++;

        var f = ease(M.t / cf.cekme);
        var H = holdPoint(pl, cf);

        M.x = M.sx + (H.x - M.sx) * f;
        M.y = M.sy + (H.y - M.sy) * f;
        M.z = M.sz + (H.z - M.sz) * f;
        M.r = cf.boyut * (0.3 + 0.7 * f);
        drawMoon(w, cf, M, f > 0.5);

        if (M.t % 14 === 0) snd(w, "minecraft:entity.wither.ambient", M.x, M.y, M.z, 3.0, 0.5);

        if (M.t >= cf.cekme)
        {
            var p = pl.getPosition();

            M.ph = "hold";
            M.t = 0;
            ring(w, p.x, p.y + 0.3, p.z, 3, 24, "cloud");
            ring(w, p.x, p.y + 0.3, p.z, 5, 32, "smoke");
            snd(w, "minecraft:block.anvil.land", p.x, p.y, p.z, 1.5, 0.5);
            abar(pl, mappet.style("light_purple", "bold") + "AY EL\u0130NDE  \u2022  tekrar bas: FIRLAT");
        }

        return true;
    }

    if (M.ph === "hold")
    {
        var H2 = holdPoint(pl, cf);

        M.x += (H2.x - M.x) * 0.4;
        M.y += (H2.y - M.y) * 0.4;
        M.z += (H2.z - M.z) * 0.4;
        M.r = cf.boyut;
        M.t++;
        drawMoon(w, cf, M, true);

        if (M.t % 4 === 0)
        {
            var a = aimAt(pl, cf);

            try { w.spawnParticles(pl, ptype("flame"), true, a.x, a.y + 0.3, a.z, 5, 0.25, 0.25, 0.25, 0.01); } catch (e) {}
        }

        if (M.t % 20 === 0)
        {
            var left = Math.max(0, cf.tutmaSn - Math.floor(M.t / 20));
```
