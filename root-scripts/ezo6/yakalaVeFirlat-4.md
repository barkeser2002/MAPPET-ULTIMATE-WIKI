# ezo6.js — yakalaVeFirlat() (satır 508)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](yakalaVeFirlat-3.md)

```javascript
                yesilCizgi(ww, elX, elY, elZ, sx, sy, sz, 0.22, 5, 0.2);
                yesil(ww, sx, sy, sz, 45, 1.15);
                yesilHalka(ww, sx, (sNow ? Number(sNow.y) : kilit.y) + 0.2, sz, 1.4, 22, 0.14);
            }

            f++;
            if (f < toplamTick && Number(pl.getStates().getNumber(K_KOL_LOOP)) === loop) {
                ctx.scheduleScript(1, dongu);
            } else {
                if (oyuncuBase) morphUygula(pl, oyuncuBase);
                if (saldiranBase) morphUygula(saldiran, saldiranBase);
                iksirKaldir(saldiran, "slowness");
                pl.getStates().setNumber(K_KOL_AKTIF, 0);
            }
        } catch (err) {
            try {
                var plErr = ctx.getServer().getPlayer(ad);
                if (plErr) plErr.getStates().setNumber(K_KOL_AKTIF, 0);
            } catch (eEnd) {}
        }
    });
}
```
