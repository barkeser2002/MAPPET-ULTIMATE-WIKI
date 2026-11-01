# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 4/13 · [önceki](main-3.md) · [sonraki](main-5.md)

```javascript
                        sz + vz * tt,
                        tt * 24, tt * 16, 80, null);
                });
            })(step);
        }
    }

    // ---------- Yardımcı: küresel enkaz patlaması ----------
    function blastDebris(ctx, ox, oy, oz, count, power, life) {
        for (var d = 0; d < count; d++) {
            var theta = Math.random() * Math.PI * 2;
            var phi   = Math.acos(2 * Math.random() - 1);
            var spd   = power * (0.4 + Math.random() * 0.6);
            launchBlockMorph(ctx, debrisMorphs[d % debrisMorphs.length], ox, oy, oz,
                Math.sin(phi) * Math.cos(theta) * spd,
                Math.abs(Math.cos(phi)) * spd * 0.7 + 0.3,
                Math.sin(phi) * Math.sin(theta) * spd, life);
        }
    }

    // ---------- Yardımcı: genişleyen şok dalgası ----------
    function shockwaveRing(ctx, ox, oy, oz, morph, maxR, ticks) {
        for (var st = 0; st < ticks; st++) {
            (function(stt) {
                ctx.scheduleScript(stt, function(c2) {
                    var r  = (stt / ticks) * maxR;
                    var w2 = c2.getWorld();
                    var pts = 22;
                    for (var i = 0; i < pts; i++) {
                        var a  = (i / pts) * Math.PI * 2;
                        var ca = Math.cos(a), sa = Math.sin(a);
                        w2.displayMorph(morph, 2,
                            ox + (rightX * ca + upX * sa) * r,
                            oy + (upY * sa) * r,
                            oz + (rightZ * ca + upZ * sa) * r,
                            a * 57.3, 0, 80, null);
                    }
                });
```
