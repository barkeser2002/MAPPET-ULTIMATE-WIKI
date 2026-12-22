# zamantasi.js — domeStep() (satır 731)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](domeStep.md)

```javascript
        // canlılar yavaşlar
        if (job.t % 10 === 0)
        {
            var all = toArr(c.getServer().getEntities("@e[x=" + Math.floor(ctr.x) + ",y=" + Math.floor(ctr.y) + ",z=" + Math.floor(ctr.z) + ",r=" + job.R + "]"));

            for (var a = 0; a < all.length; a++)
            {
                var e = all[a];

                if (e.getMaxHp() <= 0 || e.getName() === job.owner || st.allies[e.getName()]) continue;

                e.executeCommand("effect @s slowness 2 3 true");
                e.executeCommand("effect @s mining_fatigue 2 1 true");
                e.executeCommand("effect @s weakness 2 1 true");
            }
        }

        // kabarcık görseli: kabuk halkaları ve saat
        if (ex !== undefined && job.t % 3 === 0)
        {
            for (var lat = -0.6; lat <= 1.0; lat += 0.55)
            {
                ring(ex, ctr.x, ctr.y + 1 + job.R * Math.sin(lat) * 0.6, ctr.z, job.R * Math.cos(lat), 10, lat > 0.4 ? C_GOLD : C_GREEN, job.t * 0.04 * (lat < 0 ? -1 : 1));
            }

            if (job.t % 6 === 0) clockFx(ex, ctr.x, ctr.y, ctr.z, job.R * 0.55, job.t, false);
            if (job.t % 20 === 0) ps(ex, "block.note.hat", ctr.x, ctr.y, ctr.z, 0.5, 0.5);
        }
    }
}
```
