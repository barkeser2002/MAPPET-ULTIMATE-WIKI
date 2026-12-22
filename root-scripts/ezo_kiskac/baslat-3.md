# ezo_kiskac.js — baslat() (satır 634)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](baslat-2.md) · [sonraki](baslat-4.md)

```javascript
            var ext = t < T1 ? easeOut(t / T1) : 1;
            var El = elKonum(pl, Bc, ext);
            if (t < T5 + 6) {
                yesil(ww, El.x, El.y, El.z, 2 + Math.floor(t / 28), 0.14);
                if (t < T1 + 10) {
                    var rg = 0.8 * (1 - ext * 0.6);
                    for (var g = 0; g < 3; g++) {
                        var dir = norm3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
                        yesil(ww, El.x + dir.x * rg, El.y + dir.y * rg, El.z + dir.z * rg, 1, 0.02);
                    }
                }
            }

            if (t === 0) { snd(ww, SES.hazir, El.x, El.y, El.z, 1.4, 0.7); }
            if (t === 8) { snd(ww, SES.portal, El.x, El.y, El.z, 1.2, 0.5); }

            if (t >= T1 && t < T5) {
                var f = t < T2 ? (t - T1) / T_AKIS : 1;
                akisCiz(ww, El, Bc, f, t);
                if (t === T1) { snd(ww, SES.bakis, El.x, El.y, El.z, 1.2, 0.5); snd(ww, SES.vizilti, El.x, El.y, El.z, 0.9, 1.6); }
                if (t % 14 === 0) snd(ww, SES.uğultu, El.x, El.y, El.z, 0.9, 0.6 + f * 0.4);
            }

            if (t === T2) {
                lock = { x: tpos.x, y: tpos.y, z: tpos.z };
                zeminY = tpos.y;
                iksir(h, "slowness", 30, 250); iksir(h, "weakness", 30, 4);
                snd(ww, SES.kavra, Bc.x, Bc.y, Bc.z, 1.6, 0.5);
                snd(ww, SES.bas, Bc.x, Bc.y, Bc.z, 1.5, 0.5);
                yesil(ww, Bc.x, Bc.y, Bc.z, 50, 0.9);
                yesilHalka(ww, Bc.x, Bc.y, Bc.z, 1.0, 26, 0.05);
            }
```
