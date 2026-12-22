# uzaytasi.js — kuyuAdimi() (satır 1294)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kuyuAdimi(c, D, simdiMs, t)
{
    var ks = anahtarlar(D.get("ku"));

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("ku").get(ks[i]);
        var sahip = D.get("kuo").get(ks[i]);

        if (d === null || d === undefined) continue;

        if (simdiMs >= d[6]) { kuyuPatlat(c, d); kuyuBitir(c, ks[i]); continue; }

        var w = dunyaAl(c, d[1]);
        var cx = d[2], cy = d[3], cz = d[4], r = d[5];
        var guc = d[7];
        var yakin = liste(w.getEntities(cx, cy, cz, r));
        var f = 1 - 0.015 * guc;

        for (var k = 0; k < yakin.length; k++)
        {
            var e = yakin[k];

            if (!e || !e.isLivingBase()) continue;
            if (e.isPlayer() && lc(e.getName()) === lc(sahip)) continue;
            if (korumaliMi(c, e)) continue;

            var q = e.getPosition();
            var dx = q.x - cx, dz = q.z - cz;
            var rad = Math.sqrt(dx * dx + dz * dz);
            var ac = Math.atan2(dz, dx) + 0.22;
            var yeniR = Math.max(1.2, rad * f);
            var nx = cx + Math.cos(ac) * yeniR, nz = cz + Math.sin(ac) * yeniR;
            var ny = q.y + (cy - q.y) * 0.15;

            e.setPosition(nx, ny, nz);
        }

        // spiral kollar
        var stil = EFEKT_STILLERI[0];

        for (var arm = 0; arm < 3; arm++)
        {
            for (var j = 0; j < 6; j++)
            {
                var a = t * 0.35 + arm * 2.09 + j * 0.5;
                var rr = r * (1 - j / 6);

                parcacik(w, stil.p[arm % 2], cx + Math.cos(a) * rr, cy + j * 0.15 - 0.4, cz + Math.sin(a) * rr, 1, 0, 0, 0, 0);
            }
        }

        if (t % 10 === 0) { try { w.playSound("minecraft:block.portal.ambient", cx, cy, cz, 0.5, 1.6); } catch (err) {} }
    }
}
```
