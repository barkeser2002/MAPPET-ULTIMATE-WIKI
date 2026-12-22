# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](iskeletCikarSahnesi-7.md) · [sonraki](iskeletCikarSahnesi-9.md)

```javascript
                yesilCizgi(ww, iskeletBaslangic.x, iskeletBaslangic.y, iskeletBaslangic.z,
                           curIX, curIY, curIZ, 0.25, 5, 0.22);
                yesil(ww, curIX, curIY + 0.5, curIZ, 32, 0.85);

                if (tIF < 0.88) {
                    iskeletGoster(ww, iskeletMorph, 2, curIX, curIY - 0.6, curIZ, doomYaw + tIF * 140, tIF * 55);
                } else if (!iskeletYokOldu) {
                    iskeletYokOldu = true;
                    snd(ww, SES.patlama, karsiX, karsiY + 0.4, karsiZ, 2.2, 0.7);
                    snd(ww, SES.bas, karsiX, karsiY + 0.4, karsiZ, 1.8, 0.55);
                    yesil(ww, karsiX, karsiY + 0.6, karsiZ, 110, 1.45);
                    yesilHalka(ww, karsiX, karsiY + 0.2, karsiZ, 1.9, 30, 0.16);
                    yesilKure(ww, karsiX, karsiY + 0.7, karsiZ, 1.6, 55);
                }
            }

            // Hedef sola fırlatıldıktan sonra yerde tam alçak (-90° yatık) baygın kalır
            if (f >= fSolFirlat && f < fToplam) {
                if (f === fSolFirlat) {
                    snd(ww, SES.dusme, bayginKonum.x, bayginKonum.y + 0.1, bayginKonum.z, 1.6, 0.75);
                    yesil(ww, bayginKonum.x, bayginKonum.y + 0.2, bayginKonum.z, 45, 0.9);
                }
                try {
                    h.setPosition(bayginKonum.x, bayginKonum.y, bayginKonum.z);
                    h.setMotion(0, 0, 0);
                    h.setFallDistance(0);
                    iksir(h, "slowness", 35, 250);
                    iksir(h, "blindness", 35, 1);
                } catch (eBay) {}
```
