# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](iskeletCikarSahnesi-8.md)

```javascript
                var tBay = (f - fSolFirlat) / Math.max(1, CONFIG.solFirlatSure + CONFIG.iskeletFirlatSure + CONFIG.bayginSure);
                bayginMorphUygula(h, hedefBase, tBay);

                if (f % 8 === 0) {
                    yesil(ww, bayginKonum.x, bayginKonum.y + 0.15, bayginKonum.z, 8, 0.65);
                }
            }

            // OyuncuAdi sağ elle iskelet fırlatma bittikten sonra normal pozuna döner
            if (f >= fIskeletFirlat && doomBase) {
                morphUygula(pl, doomBase);
            }

            f++;
            if (f < fToplam) {
                ctx.scheduleScript(1, dongu);
            } else {
                if (doomBase) morphUygula(pl, doomBase);
                if (hedefBase) morphUygula(h, hedefBase);
                iksirKaldir(h, "slowness");
                iksirKaldir(h, "blindness");
                if (eskiGamemode !== null && eskiGamemode !== 3) gamemodeAyarla(ctx, h, eskiGamemode);
                pl.getStates().setNumber("doom_iskelet_aktif", 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) {
                    plErr.getStates().setNumber("doom_iskelet_aktif", 0);
                    if (doomBase) morphUygula(plErr, doomBase);
                }
                if (hedefBase) morphUygula(h, hedefBase);
                iksirKaldir(h, "slowness");
                iksirKaldir(h, "blindness");
                if (eskiGamemode !== null && eskiGamemode !== 3) gamemodeAyarla(ctx, h, eskiGamemode);
            } catch (eEnd) {}
        }
    });
}
```
