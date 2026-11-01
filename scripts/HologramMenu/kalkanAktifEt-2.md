# HologramMenu.js — kalkanAktifEt() (satır 308)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](kalkanAktifEt.md) · [sonraki](kalkanAktifEt-3.md)

```javascript
                spawnFx(world, "happyVillager", px, py, minZ, 1, 0, 0, 0, 0);
                spawnFx(world, "happyVillager", px, py, maxZ, 1, 0, 0, 0, 0);
            }
        }
        // Z-Y yüzeyleri
        for (var pz = minZ; pz <= maxZ; pz += step) {
            for (var py = minY; py <= maxY; py += step) {
                spawnFx(world, "happyVillager", minX, py, pz, 1, 0, 0, 0, 0);
                spawnFx(world, "happyVillager", maxX, py, pz, 1, 0, 0, 0, 0);
            }
        }
        // Tavan ve Taban (X-Z)
        for (var px = minX; px <= maxX; px += step) {
            for (var pz = minZ; pz <= maxZ; pz += step) {
                spawnFx(world, "happyVillager", px, minY, pz, 1, 0, 0, 0, 0);
                spawnFx(world, "happyVillager", px, maxY, pz, 1, 0, 0, 0, 0);
            }
        }

        // --- Entity kontrolü ---
        var entities = world.getEntities(cx, cy, cz, taramaR);

        for (var i = 0; i < entities.size(); i++)
        {
            var e = entities.get(i);
            if (!e || !e.isLivingBase()) continue;
            if (yetkiliMi(e)) continue;

            var ep = e.getPosition();
            var ex = ep.x;
            var ey = ep.y;
            var ez = ep.z;

            // Entity kutunun içinde veya sınıra yakın mı?
            // Her eksen için sınıra olan en yakın mesafeyi bul
            var içerde = (ex >= minX && ex <= maxX && ey >= minY && ey <= maxY && ez >= minZ && ez <= maxZ);

            // X ekseninde sınıra mesafe
            var distXMin = ex - minX;  // sol duvara mesafe
            var distXMax = maxX - ex;  // sağ duvara mesafe
```
