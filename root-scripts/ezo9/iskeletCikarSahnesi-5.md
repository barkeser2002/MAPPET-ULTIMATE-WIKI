# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](iskeletCikarSahnesi-4.md) · [sonraki](iskeletCikarSahnesi-6.md)

```javascript
                if (f === fSaplama) {
                    snd(ww, SES.cikarma, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 2.2, 0.75);
                    snd(ww, SES.patlama, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 1.5, 0.9);
                    yesilKure(ww, kilitPos.x, kilitPos.y + hh * 0.55, kilitPos.z, 1.3, 55);
                }

                yesilCizgi(ww, kilitPos.x, kilitPos.y + hh * 0.55, kilitPos.z,
                           cikX, cikY, cikZ, 0.18, 6, 0.18);
                yesil(ww, cikX, cikY, cikZ, 40, 0.9);
                iskeletGoster(ww, iskeletMorph, 3, cikX, cikY - 0.8, cikZ, doomYaw + 20, 0);
            }
            // 4a) ADAMI TUTUP SOL ELE ALMA VE SOL ELİ SOLA GÖTÜRME
            else if (f < fSolTutGotur) {
                var tG = sinirla((f - fCikarma) / Math.max(1, fSolTutGotur - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("solTutGotur", tG)));

                var solGoturX = lerp(kilitPos.x, Number(pp.x) + ileriX * 0.85 + solX * 1.05, yumusat(tG));
                var solGoturY = lerp(kilitPos.y, yuzeyY(ww, Number(pp.x) + solX * 1.05, Number(pp.z) + solZ * 1.05, kilitPos.y), yumusat(tG));
                var solGoturZ = lerp(kilitPos.z, Number(pp.z) + ileriZ * 0.85 + solZ * 1.05, yumusat(tG));

                if (f === fCikarma) {
                    snd(ww, SES.kilit, solGoturX, solGoturY + 1.0, solGoturZ, 1.5, 1.05);
                }

                try {
                    h.setPosition(solGoturX, solGoturY, solGoturZ);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                } catch (eSG) {}
```
