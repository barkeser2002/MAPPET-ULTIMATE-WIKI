# ezo6.js — yakalaVeFirlat() (satır 508)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](yakalaVeFirlat-2.md) · [sonraki](yakalaVeFirlat-4.md)

```javascript
                // Tutulan el çevresinde yeşil reddust izi
                yesilCizgi(ww,
                    Number(pNow.x) + sagX * 0.35 * kolSign, Number(pNow.y) + 1.25, Number(pNow.z) + sagZ * 0.35 * kolSign,
                    elX, elY, elZ, 0.22, 3, 0.14);
                yesil(ww, elX, elY, elZ, 16, 0.4);
            } else if (f < toplamTick) {
                // 2. AŞAMA (BİRAZ HIZLI): Kolunu tutup geriye fırlatma
                if (!firlatildi) {
                    firlatildi = true;
                    iksirKaldir(saldiran, "slowness");
                    geriyeIt(pl, saldiran, CONFIG.firlatmaGucu, CONFIG.firlatmaYuk);
                    snd(ww, SES.firlat, kilit.x, kilit.y + 1.1, kilit.z, 2.1, 0.85);
                    snd(ww, SES.savur, Number(pNow.x), Number(pNow.y) + 1.2, Number(pNow.z), 1.6, 0.95);
                }

                var tFirlat = sinirla((f - CONFIG.tutmaSure) / Math.max(1, CONFIG.firlatmaSure - 1), 0, 1);

                if (oyuncuBaz) {
                    morphUygula(pl, nbtUret(oyuncuBaz, sahipKolPozu("firlatma", tFirlat, kolTarafi)));
                }
                if (saldiranBaz) {
                    morphUygula(saldiran, nbtUret(saldiranBaz, saldirganElHavadaPozu("firlatma", tFirlat, kolTarafi)));
                }

                var sNow = null;
                try { sNow = saldiran.getPosition(); } catch (eS) {}
                var sx = sNow ? Number(sNow.x) : kilit.x;
                var sy = sNow ? Number(sNow.y) + 1.0 : kilit.y + 1.0;
                var sz = sNow ? Number(sNow.z) : kilit.z;
```
