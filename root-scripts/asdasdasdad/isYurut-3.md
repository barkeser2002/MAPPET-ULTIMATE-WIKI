# asdasdasdad.js — isYurut() (satır 316)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](isYurut-2.md) · [sonraki](isYurut-4.md)

```javascript
    // ---------- v1.3: KONUŞAN FİGÜR (Entity 303 tarzı, ArmorStand) ----------
    else if (t === "figur") {
        if (j.i === 0) {
            var lkF = bakisOfset(h, 4);
            var ywF = oyuncuyaBakanYaw(lkF.x, lkF.z);
            karaEntityCikar(c, h, lkF.x, lkF.z, ywF, j.uid);
            j.fx = lkF.x; j.fz = lkF.z;
        }
        if (j.i === 8) { try { h.send("§8§o[303] §fSeni bekliyordum..."); } catch (e) {} ses(c, h, "entity.endermen.stare", 0.6, 0.7, 0, 0); }
        if (j.i === 16) { try { h.send("§4[303] §cBana yaklaş!"); } catch (e) {} }
        if (j.i === 24) { try { h.send("§4[303] §4KAÇMA!"); } catch (e) {} ses(c, h, "entity.ghast.scream", 1.0, 1.2, 0, 0); }
        // 24-32 arası hızla yaklaş
        if (j.i >= 24 && j.i <= 32) {
            var prog = (j.i - 24) / 8;
            var dist = 3 - prog * 2.5;
            var lkC = bakisOfset(h, dist);
            karaEntityTasi(c, h, lkC.x, lkC.z, j.uid);
            parcacik(c, h, "smoke", 4, 0.4, 1.2, 0.05);
            // Kırmızı göz partikülü de ekle
            try { parcacik(c, h, "redstone", 2, 0.1, 1.8, 0); } catch (e) {}
        }
        if (j.i === 33) {
            karaEntityTemizleJob(c, j.uid);
            for (var pk = 0; pk < 25; pk++) parcacik(c, h, "smoke", 3, 0.6, 1.2, 0.1);
            for (var pk2 = 0; pk2 < 15; pk2++) parcacik(c, h, "large_smoke", 2, 0.5, 1.4, 0.05);
            ses(c, h, "entity.generic.explode", 0.8, 1.0, 0, 0);
            ses(c, h, "entity.ghast.scream", 0.9, 1.4, 0, 0);
            efektVer(h, "blindness", tk(2, 2), 0);
        }
    }
```
