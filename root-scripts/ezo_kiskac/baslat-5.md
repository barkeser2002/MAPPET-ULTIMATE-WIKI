# ezo_kiskac.js — baslat() (satır 634)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](baslat-4.md)

```javascript
            if (t >= T4 && t < T5) {
                var kk = (t - T4) / T_SIKIS, rs = lerp(2.6, 0.2, easeIn(kk));
                yesilKure(ww, Bc.x, Bc.y, Bc.z, rs, 40);
                yesilKure(ww, Bc.x, Bc.y, Bc.z, rs * 0.6, 24);
                sarmaCiz(ww, lock, hh, 1.0, t, lockLift);
                if (t === T4) snd(ww, SES.lanet, Bc.x, Bc.y, Bc.z, 1.6, 0.5);
                if (t === T5 - 4) snd(ww, SES.tetik, Bc.x, Bc.y, Bc.z, 1.5, 1.9);
            }

            if (t === T5) {
                blastB = { x: lock.x, y: lock.y + lockLift + hh * 0.5, z: lock.z };
                iksirKaldir(h, "slowness"); iksirKaldir(h, "weakness");
                patlamaYap(ctx, pl, h, blastB, zeminY);
                pl.sendTitleDurations(2, 20, 10);
                pl.sendTitle("§a§lPATLADI");
                var inis = 0;
                ctx.scheduleScript(1, function sf(c3) {
                    try { h.setFallDistance(0); } catch (e5) {}
                    inis++;
                    if (inis < 70) c3.scheduleScript(1, sf);
                });
            }
            if (t > T5 && t < T5 + 14) {
                var bt = t - T5, rb = 0.8 + bt * 0.9;
                yesilKure(ww, blastB.x, blastB.y, blastB.z, rb, 45);
                yesilHalka(ww, blastB.x, zeminY + 0.2, blastB.z, rb, 36, 0.12);
                if (bt % 3 === 0) snd(ww, SES.patla, blastB.x, blastB.y, blastB.z, 1.0, 0.8 + bt * 0.03);
            }

            t++;
            if (t < T_SON) ctx.scheduleScript(1, dongu);
            else temizle(ctx, adC, h, token);
        } catch (err) {
            hata(p, "Güç", err);
            try { temizle(ctx, adC, h, token); } catch (x) {}
        }
    });
}
```
