# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](iskeletCikarSahnesi-5.md) · [sonraki](iskeletCikarSahnesi-7.md)

```javascript
                var solElX = Number(pp.x) + ileriX * 0.85 + solX * lerp(0.35, 1.05, yumusat(tG));
                var solElY = Number(pp.y) + 1.22;
                var solElZ = Number(pp.z) + ileriZ * 0.85 + solZ * lerp(0.35, 1.05, yumusat(tG));
                yesilCizgi(ww, Number(pp.x) + solX * 0.35, Number(pp.y) + 1.22, Number(pp.z) + solZ * 0.35,
                           solElX, solElY, solElZ, 0.2, 4, 0.16);
                yesil(ww, solElX, solElY, solElZ, 22, 0.65);

                iskeletGoster(ww, iskeletMorph, 3, iskeletPos.x, iskeletPos.y - 0.8, iskeletPos.z, doomYaw + 20, 0);
            }
            // 4b) SOL EL İLE ADAMI SOLA FIRLATMA + FIRLATTIĞI GİBİ GAMEMODE 3
            else if (f < fSolFirlat) {
                var tL = sinirla((f - fSolTutGotur) / Math.max(1, fSolFirlat - 1), 0, 1);
                if (doomBaz) morphUygula(pl, nbtUret(doomBaz, doomPozu("solFirlat", tL)));

                if (!solFirlatildi) {
                    solFirlatildi = true;
                    iksirKaldir(h, "slowness");
                    gamemodeAyarla(ctx, h, 3);
                    snd(ww, SES.firlat, Number(pp.x) + solX, Number(pp.y) + 1.0, Number(pp.z) + solZ, 2.0, 0.85);
                    try {
                        h.addMotion(solX * CONFIG.solFirlatGucu, CONFIG.solFirlatYuk, solZ * CONFIG.solFirlatGucu);
                        h.setFallDistance(0);
                    } catch (eSF) {}
                }

                iskeletGoster(ww, iskeletMorph, 3, iskeletPos.x, iskeletPos.y - 0.8, iskeletPos.z, doomYaw + 20, 0);
```
