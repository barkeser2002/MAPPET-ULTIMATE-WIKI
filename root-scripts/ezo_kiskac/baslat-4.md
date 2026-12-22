# ezo_kiskac.js — baslat() (satır 634)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](baslat-3.md) · [sonraki](baslat-5.md)

```javascript
            if (lock && t < T5) {
                var cov = t >= T3 ? sinirla((t - T3) / T_SARMA, 0, 1) : 0;
                lockLift = t >= T3 ? easeOut(cov) * 0.45 : 0;
                var tr = (t >= T3 ? 0.015 + 0.05 * cov : 0.01);
                h.setPosition(lock.x + (Math.random() - 0.5) * tr * 2, lock.y + lockLift, lock.z + (Math.random() - 0.5) * tr * 2);
                h.setMotion(0, 0, 0);
                h.setFallDistance(0);
                if (t % 10 === 0) { iksir(h, "slowness", 30, 250); iksir(h, "weakness", 30, 4); }
                if (t % 2 === 0) yesilHalka(ww, lock.x, lock.y + 0.1, lock.z, 1.0 + Math.sin(t * 0.1) * 0.12, 12, 0.02);
            }

            if (t >= T2 && t < T3) {
                kavraCiz(ww, lock, hh, yon, (t - T2) / T_TUT, t);
                if (t === T2 + 10) snd(ww, SES.lanet, Bc.x, Bc.y, Bc.z, 0.7, 1.4);
            }

            if (t >= T3 && t < T4) {
                var cv = (t - T3) / T_SARMA;
                sarmaCiz(ww, lock, hh, cv, t, lockLift);
                var iv = Math.max(4, Math.round(lerp(14, 4, cv)));
                if ((t - T3) % iv === 0) {
                    snd(ww, SES.bas, Bc.x, Bc.y, Bc.z, 1.3, 0.5 + cv * 0.9);
                    yesilHalka(ww, Bc.x, Bc.y, Bc.z, 0.9, 16, 0.02);
                }
                if ((t - T3) % 20 === 0) snd(ww, SES.uğultu, Bc.x, Bc.y, Bc.z, 1.0, 0.6 + cv * 0.8);
                if (t === T3) snd(ww, SES.portal, Bc.x, Bc.y, Bc.z, 1.3, 0.5);
            }
```
