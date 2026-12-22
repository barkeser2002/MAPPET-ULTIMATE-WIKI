# ezo10.js — devasaTopSahnesi() (satır 521)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](devasaTopSahnesi.md) · [sonraki](devasaTopSahnesi-3.md)

```javascript
                // İki elin üstünde içi dolu yeşil top oluşur ve ağır ağır büyür
                var rNow = lerp(CONFIG.baslangicTopR, CONFIG.maxTopYaricap, yumusat(tB));
                var topY = curY + 2.3 + rNow * 0.65;
                var kabukSayisi = Math.floor(lerp(28, 56, tB));
                var icSayisi = Math.floor(lerp(12, 30, tB));
                iciDoluTop(ww, startX, topY, startZ, rNow, kabukSayisi, icSayisi, 0.12);

                if (f % 8 === 0) {
                    snd(ww, SES.enerji, startX, topY, startZ, 1.2, 0.75 + tB * 0.5);
                }
            } else {
                // Fırlatma aşaması: içi dolu yeşil topu baktığın bloğa fırlat
                curY = tepeY;
                var tF = sinirla((f - fBuyume) / Math.max(1, CONFIG.firlatmaSure - 1), 0, 1);

                try {
                    pl.setPosition(startX, curY, startZ);
                    pl.setMotion(0, 0, 0);
                    pl.setFallDistance(0);
                } catch (ePF) {}

                if (baz) morphUygula(pl, nbtUret(baz, ikiElPozu(tF, true)));

                if (!topBaslangic) {
                    var rStart = CONFIG.maxTopYaricap;
                    topBaslangic = { x: startX, y: curY + 2.3 + rStart * 0.65, z: startZ };
                    snd(ww, SES.firlat, topBaslangic.x, topBaslangic.y, topBaslangic.z, 2.2, 0.75);
                }

                var fx = lerp(topBaslangic.x, hedef.x, easeIn(tF));
                var fy = lerp(topBaslangic.y, hedef.y + 0.5, easeIn(tF));
                var fz = lerp(topBaslangic.z, hedef.z, easeIn(tF));
                var rFly = lerp(CONFIG.maxTopYaricap, 2.4, easeIn(tF));
```
