# ezo10.js — devasaTopSahnesi() (satır 521)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](devasaTopSahnesi-2.md)

```javascript
                iciDoluTop(ww, fx, fy, fz, rFly, 46, 24, 0.14);

                if (tF >= 0.95 && !patladi) {
                    patladi = true;
                    var kirilanlar = patlatVeKaydet(ww, hedef.x, hedef.y, hedef.z, CONFIG.patlamaYaricapi, CONFIG.sahip);
                    bloklariGeriGetir(ctx, kirilanlar);
                    mesaj(pl, "Top bloğa çarptı! Alan patladı (" + kirilanlar.length + " blok), 10 saniye sonra geri gelecek.");
                }
            }

            f++;
            if (f < fToplam) {
                ctx.scheduleScript(1, dongu);
            } else {
                if (baseMorph) morphUygula(pl, baseMorph);
                try { pl.setFallDistance(0); } catch (eFD) {}
                pl.getStates().setNumber("yesil_daire_aktif", 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) {
                    plErr.getStates().setNumber("yesil_daire_aktif", 0);
                    if (baseMorph) morphUygula(plErr, baseMorph);
                }
            } catch (eEnd) {}
        }
    });
}
```
