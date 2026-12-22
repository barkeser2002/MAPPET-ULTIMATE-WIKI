# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](iskeletCikarSahnesi-2.md) · [sonraki](iskeletCikarSahnesi-4.md)

```javascript
            // 1) SAĞ ELİ HAVAYA KALDIRIP ENERJİ TOPLAMA
            if (f < fEnerji) {
                try {
                    h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eK1) {}

                var tE = sinirla(f / Math.max(1, fEnerji - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("enerji", tE)));

                var elX = Number(pp.x) + ileriX * 0.25 + sagX * 0.42;
                var elY = Number(pp.y) + lerp(1.3, 2.35, yumusat(tE));
                var elZ = Number(pp.z) + ileriZ * 0.25 + sagZ * 0.42;

                if (f === 0) snd(ww, SES.hazir, elX, elY, elZ, 1.5, 0.8);
                if (f % 5 === 0) snd(ww, SES.enerji, elX, elY, elZ, 1.1, 0.8 + tE * 0.6);

                var rToplam = lerp(1.6, 0.25, easeIn(tE));
                yesil(ww, elX, elY, elZ, 26, 0.55);
                yesilHalka(ww, elX, elY, elZ, rToplam, 24, 0.08);
                yesilKure(ww, elX, elY, elZ, lerp(1.2, 0.35, tE), 22);
            }
            // 2) ELİ GÖVDEYE SOKMA
            else if (f < fSaplama) {
                try {
                    h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eK2) {}

                var tS = sinirla((f - fEnerji) / Math.max(1, fSaplama - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("saplama", tS)));
```
