# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](iskeletCikarSahnesi-6.md) · [sonraki](iskeletCikarSahnesi-8.md)

```javascript
                try {
                    var hNow = h.getPosition();
                    bayginKonum = {
                        x: Number(hNow.x),
                        y: yuzeyY(ww, Number(hNow.x), Number(hNow.z), Number(hNow.y)),
                        z: Number(hNow.z)
                    };
                    yesil(ww, Number(hNow.x), Number(hNow.y) + 0.6, Number(hNow.z), 18, 0.75);
                } catch (eHN) {}
            }
            // 5) SAĞ EL İLE İSKELETİ KARŞIYA FIRLATIP YOK ETME
            else if (f < fIskeletFirlat) {
                var tIF = sinirla((f - fSolFirlat) / Math.max(1, fIskeletFirlat - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("iskeletFirlat", tIF)));

                if (!iskeletBaslangic) {
                    iskeletBaslangic = { x: iskeletPos.x, y: iskeletPos.y, z: iskeletPos.z };
                    snd(ww, SES.firlat, iskeletBaslangic.x, iskeletBaslangic.y, iskeletBaslangic.z, 2.1, 0.8);
                }

                var karsiX = iskeletBaslangic.x + bakX * CONFIG.iskeletMesafe;
                var karsiZ = iskeletBaslangic.z + bakZ * CONFIG.iskeletMesafe;
                var karsiY = yuzeyY(ww, karsiX, karsiZ, iskeletBaslangic.y);

                var curIX = lerp(iskeletBaslangic.x, karsiX, yumusat(tIF));
                var curIY = lerp(iskeletBaslangic.y, karsiY + 0.35, yumusat(tIF)) + Math.sin(tIF * Math.PI) * 0.7;
                var curIZ = lerp(iskeletBaslangic.z, karsiZ, yumusat(tIF));
```
