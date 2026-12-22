# ezo4.js — yumrukVePuskurt() (satır 355)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](yumrukVePuskurt-2.md)

```javascript
                try {
                    h.addMotion(
                        bak.x * CONFIG.puskurtmeGucu,
                        CONFIG.puskurtmeYuk,
                        bak.z * CONFIG.puskurtmeGucu
                    );
                    h.setFallDistance(0);
                } catch (eMot) {}

                var izTick = 0;
                ctx.scheduleScript(1, function izDongu(cIz) {
                    try {
                        var hNow = h.getPosition();
                        yesil(ww, hNow.x, hNow.y + 0.7, hNow.z, 18, 0.75);
                    } catch (eIz) {}
                    izTick++;
                    if (izTick < 10) cIz.scheduleScript(1, izDongu);
                });
            } else if (t < CONFIG.yumrukSure + 6) {
                yesil(ww, elX, elY, elZ, 10, 0.45);
            }

            t++;
            if (t < CONFIG.yumrukSure + 6) {
                ctx.scheduleScript(1, dongu);
            } else {
                pl.getStates().setNumber("yy_aktif", 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) plErr.getStates().setNumber("yy_aktif", 0);
            } catch (eEnd) {}
        }
    });
}
```
