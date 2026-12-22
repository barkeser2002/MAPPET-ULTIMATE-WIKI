# asdasdasdad.js — isYurut() (satır 316)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](isYurut-3.md) · [sonraki](isYurut-5.md)

```javascript
    // ---------- v1.3: KOPYA (Entity 303 tarzı, ArmorStand) ----------
    else if (t === "kopya") {
        if (j.i === 0) {
            var adt = j.adet || 6;
            for (var ki = 0; ki < adt; ki++) {
                var aa = (ki / adt) * Math.PI * 2;
                var kx = Math.cos(aa) * 3;
                var kz = Math.sin(aa) * 3;
                var fyaw = oyuncuyaBakanYaw(kx, kz);
                karaEntityCikar(c, h, kx, kz, fyaw, j.uid);
            }
        }
        // Her 8 tick'te partikül yenile
        if (j.i % 8 === 0) {
            var adt2 = j.adet || 6;
            for (var ki2 = 0; ki2 < adt2; ki2++) {
                var aa2 = (ki2 / adt2) * Math.PI * 2;
                try { parcacik(c, h, "redstone", 2, 0.1, 1.8, 0); } catch (e) {}
            }
        }
    }

    // ---------- PARTİKÜL BAZLI (değişmedi) ----------
    else if (t === "karanlik") {
        if (j.i % (j.aralik || 6) === 0) halkaCiz(c, h, j.mesafe || 2.5, j.adet || 10, "smoke");
    }
    else if (t === "duvar") {
        if (j.i % (j.aralik || 5) === 0) halkaCiz(c, h, j.mesafe || 1.5, j.adet || 8, "large_smoke");
    }
    else if (t === "sarmal") {
        if (j.i % 3 === 0) sarmalCiz(c, h, j.mesafe || 2.5, 8, j.i * 0.25);
    }
    else if (t === "sohbet") {
        var msjL = j.msj || [];
        var arr = j.aralik || 16;
        if (j.i % arr === 0) {
            var idx = Math.floor(j.i / arr);
            if (idx < msjL.length) { try { h.send(msjL[idx]); } catch (e) {} }
        }
        var kalan = (j.bit - n) / 1000;
        if (kalan < 1 && !j.leftSent && j.botAd) {
            try { h.send("§e" + j.botAd + " sunucudan ayrıldı"); } catch (e) {}
```
