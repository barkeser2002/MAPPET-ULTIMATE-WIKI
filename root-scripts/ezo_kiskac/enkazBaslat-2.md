# ezo_kiskac.js — enkazBaslat() (satır 517)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](enkazBaslat.md)

```javascript
    var t = 0;
    ctx.scheduleScript(1, function dongu(c2) {
        var w2 = c2.getWorld(), aktif = 0;
        for (var i2 = 0; i2 < list.length; i2++) {
            var d = list[i2];
            if (d.bitti) continue;
            aktif++;
            d.x += d.vx; d.y += d.vy; d.z += d.vz;
            d.vy -= 0.07; d.vx *= 0.985; d.vz *= 0.985;
            d.yaw += d.dyaw; d.pit += d.dpit; d.hak--;
            goster(w2, d.m, 2, d.x, d.y, d.z, d.yaw, d.pit);
            if (t % 2 === 0) yesil(w2, d.x, d.y + 0.4, d.z, 1, 0.15);
            var yer = false;
            if (d.vy < 0) {
                try { yer = !gecirgen(w2.getBlock(Math.floor(d.x), Math.floor(d.y - 0.1), Math.floor(d.z)).getBlockId()); } catch (e3) {}
            }
            if (yer || d.hak <= 0) {
                d.bitti = true;
                yesil(w2, d.x, d.y + 0.3, d.z, 8, 0.6);
                if (yer && i2 % 3 === 0) snd(w2, SES.tas, d.x, d.y, d.z, 0.7, 0.8 + Math.random() * 0.4);
            }
        }
        t++;
        if (aktif > 0 && t < 70) c2.scheduleScript(1, dongu);
    });
}
```
