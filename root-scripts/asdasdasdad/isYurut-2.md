# asdasdasdad.js — isYurut() (satır 316)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](isYurut.md) · [sonraki](isYurut-3.md)

```javascript
    // ---------- v1.3: SİLÜET (partikül tabanlı, Steve YOK) ----------
    else if (t === "siluet") {
        // İlk tick'te önünde belir
        if (j.i === 0) {
            var lk = bakisOfset(h, j.mesafe || 3);
            j.fx = lk.x; j.fz = lk.z;
            j.fyaw = oyuncuyaBakanYaw(lk.x, lk.z);
            siluetPartikul(c, h, lk.x, lk.z, j.fyaw);
            ses(c, h, "entity.endermen.stare", 0.4, 0.7, 0, 0);
        }
        // Her 6 tick'te bir partikülleri yenile (silüet canlı kalsın)
        if (j.i % 6 === 0) {
            siluetPartikul(c, h, j.fx || 0, j.fz || 3, j.fyaw || 0);
        }
    }

    // ---------- v1.3: TAKİPÇİ (partikül tabanlı, Steve YOK) ----------
    else if (t === "takipci") {
        if (j.i === 0) {
            var lk2 = bakisOfset(h, -(j.mesafe || 3));
            j.fx = lk2.x; j.fz = lk2.z;
            j.fyaw = oyuncuyaBakanYaw(lk2.x, lk2.z);
            siluetPartikul(c, h, lk2.x, lk2.z, j.fyaw);
        }
        // Her 10 tick'te yeni konuma ışınlan
        if (j.i % (j.aralik || 10) === 0) {
            var of = { x: (Math.random() - 0.5) * 6, z: (Math.random() - 0.5) * 6 };
            j.fx = of.x; j.fz = of.z;
            j.fyaw = oyuncuyaBakanYaw(of.x, of.z);
            siluetPartikul(c, h, of.x, of.z, j.fyaw);
            sesRastgele(c, h, "block.stone.step", 0.4, 0.5, 4);
        }
        // Sürekli hafif partikül yenileme
        if (j.i % 6 === 0) siluetPartikul(c, h, j.fx || 0, j.fz || -3, j.fyaw || 0);
    }
```
