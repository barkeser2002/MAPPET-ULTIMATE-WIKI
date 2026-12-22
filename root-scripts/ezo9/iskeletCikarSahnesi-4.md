# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](iskeletCikarSahnesi-3.md) · [sonraki](iskeletCikarSahnesi-5.md)

```javascript
                var sapX = lerp(Number(pp.x) + sagX * 0.42, kilitPos.x, yumusat(tS));
                var sapY = lerp(Number(pp.y) + 2.2, kilitPos.y + hh * 0.55, yumusat(tS));
                var sapZ = lerp(Number(pp.z) + sagZ * 0.42, kilitPos.z, yumusat(tS));

                if (f === fEnerji) {
                    snd(ww, SES.sapla, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 2.0, 0.7);
                    snd(ww, SES.bas, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 1.6, 0.5);
                }

                yesilCizgi(ww, Number(pp.x) + sagX * 0.35, Number(pp.y) + 1.3, Number(pp.z) + sagZ * 0.35,
                           sapX, sapY, sapZ, 0.16, 5, 0.14);
                yesil(ww, sapX, sapY, sapZ, 45, 0.85);
            }
            // 3) SAĞA ÇEKİP İSKELETİ ÇIKARMA
            else if (f < fCikarma) {
                try {
                    h.setPosition(kilitPos.x, kilitPos.y, kilitPos.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eK3) {}

                var tC = sinirla((f - fSaplama) / Math.max(1, fCikarma - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("sagCek", tC)));

                var cikX = lerp(kilitPos.x, kilitPos.x + sagX * 1.15, yumusat(tC));
                var cikY = lerp(kilitPos.y + hh * 0.5, kilitPos.y + 1.05, yumusat(tC));
                var cikZ = lerp(kilitPos.z, kilitPos.z + sagZ * 1.15, yumusat(tC));
                iskeletPos = { x: cikX, y: cikY, z: cikZ };
```
