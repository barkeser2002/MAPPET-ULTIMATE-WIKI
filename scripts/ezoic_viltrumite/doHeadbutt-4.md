# ezoic_viltrumite.js — doHeadbutt() (satır 409)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](doHeadbutt-3.md) · [sonraki](doHeadbutt-5.md)

```javascript
                var bep = be.getPosition();
                var bdx = bep.x - ex, bdz = bep.z - ez;
                var bd = Math.sqrt(bdx*bdx + bdz*bdz);
                if (bd < 0.01) bd = 0.01;
                var bf = 2.5 * (1 - Math.min(bd, 8)/8) + 0.5;
                be.addMotion((bdx/bd)*bf, 0.8, (bdz/bd)*bf);
                be.setFallDistance(0);
                be.damage(20);
            }

            // Krater
            destroyCrater(ctx, ex, ey, ez, 5);

            // Şok dalgası
            var wt = 0;
            function shockLoop(sc) {
                var sr = wt * 1.5;
                if (sr >= 7) return;
                var sw = sc.getWorld();
                var spts = Math.min(14, 8 + Math.floor(sr));
                for (var si = 0; si < spts; si++) {
                    var sa = (si / spts) * Math.PI * 2;
                    spawnFx(sw, "cloud",         ex+Math.cos(sa)*sr, ey+0.2, ez+Math.sin(sa)*sr, 1, 0.05, 0.02, 0.05, 0.01);
                    spawnFx(sw, "fireworksSpark", ex+Math.cos(sa)*sr, ey+0.1, ez+Math.sin(sa)*sr, 1, 0, 0, 0, 0.02);
                }
                wt++;
                sc.scheduleScript(1, shockLoop);
            }
            ctx.scheduleScript(2, shockLoop);

            // 2 tick sonra motion'u tekrar sıfırla (rubber band önleme)
            ctx.scheduleScript(2, function(cc) {
                try {
                    var ppp = cc.getPlayer();
                    if (ppp) { ppp.setMotion(0, 0, 0); ppp.setFallDistance(0); }
                } catch(e){}
            });

            return;
        }

        step++;
        ctx.scheduleScript(1, chargeLoop);
    }
```
