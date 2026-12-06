# dovus.js — dovusBaslat() (satır 976)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](dovusBaslat-3.md)

```javascript
            // Ezoic serbest kalır
            if (t0 === TE + 1) {
                if (S.E.base) morphUygula(pe2, S.E.base);
                iksirKaldir(pe2, "resistance");
                try { pe2.getStates().setNumber("dv_aktif", 0); } catch (e6) {}
            }
            // Hedef uyanır
            if (t0 === TE + S.faint) {
                try { pt2.send("§e[Dövüş] Kendine geliyorsun..."); } catch (e7) {}
                ses(S, "entity.player.levelup", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.6, 0.7);
                iksirKaldir(pt2, "slowness");
            }

            S.t++;
            if (S.t > bitis) { dovusBitir(ctx, S, null); return; }
            ctx.scheduleScript(1, dongu);
        } catch (err) {
            hata("dongu: " + err);
            dovusBitir(ctx, S, "§c[Dövüş] Hata: " + err);
        }
    });
}
```
