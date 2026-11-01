# gojo_skills.js — cast_purple() (satır 463)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 3/14 · [önceki](cast_purple-2.md) · [sonraki](cast_purple-4.md)

```javascript
        world.displayMorph(m, exp, x, y, z, spin + 90,  0,  96, null);
        world.displayMorph(m, exp, x, y, z, spin + 45, 90,  96, null);
    }

    // ---------- Yardımcı: BLOKLARDAN DEV KÜRE (kabuk) ----------
    function drawSphere(ox, oy, oz, radius, morph, exp, spin, blockYaw, blockPitch) {
        var bands = 5;
        for (var b = 1; b < bands; b++) {
            var latA = (b / bands) * Math.PI;
            var yy = Math.cos(latA) * radius;
            var rr = Math.sin(latA) * radius;
            var pts = Math.max(4, Math.round(rr * 2.5));
            for (var pp = 0; pp < pts; pp++) {
                var lonA = (pp / pts) * Math.PI * 2 + spin;
                world.displayMorph(morph, exp,
                    ox + Math.cos(lonA) * rr, oy + yy, oz + Math.sin(lonA) * rr,
                    blockYaw, blockPitch, 96, null);
            }
        }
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
```
