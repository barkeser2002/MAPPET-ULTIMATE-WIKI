# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 3/13 · [önceki](main-2.md) · [sonraki](main-4.md)

```javascript
            var rr = Math.sin(latA) * radius;
            var pts = Math.max(4, Math.round(rr * 2.5));
            for (var p = 0; p < pts; p++) {
                var lonA = (p / pts) * Math.PI * 2 + spin;
                world.displayMorph(morph, exp,
                    ox + Math.cos(lonA) * rr, oy + yy, oz + Math.sin(lonA) * rr,
                    blockYaw, blockPitch, 96, null);
            }
        }
        // kutuplar
        world.displayMorph(morph, exp, ox, oy + radius, oz, blockYaw, blockPitch, 96, null);
        world.displayMorph(morph, exp, ox, oy - radius, oz, blockYaw, blockPitch, 96, null);
    }

    // ---------- Yardımcı: look'a dik blok halkası ----------
    function ringMorphs(ox, oy, oz, radius, morph, exp, phase, pts) {
        if (!pts) pts = 14;
        for (var i = 0; i < pts; i++) {
            var a  = (i / pts) * Math.PI * 2 + phase;
            var ca = Math.cos(a), sa = Math.sin(a);
            world.displayMorph(morph, exp,
                ox + (rightX * ca + upX * sa) * radius,
                oy + (upY * sa) * radius,
                oz + (rightZ * ca + upZ * sa) * radius,
                a * 57.3, 0, 96, null);
        }
    }

    // ---------- Yardımcı: tek blok enkaz uçuşu ----------
    function launchBlockMorph(ctx, morph, sx, sy, sz, vx, vy, vz, life) {
        if (!life) life = 14;
        for (var step = 0; step <= life; step += 2) {
            (function(tt) {
                ctx.scheduleScript(tt, function(c2) {
                    c2.getWorld().displayMorph(morph, 3,
                        sx + vx * tt,
                        sy + vy * tt - 0.045 * tt * tt,
```
