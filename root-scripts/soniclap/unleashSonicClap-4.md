# soniclap.js — unleashSonicClap() (satır 101)

[← soniclap.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](unleashSonicClap-3.md) · [sonraki](unleashSonicClap-5.md)

```javascript
        // Merkez hat boyunca sürekli duman/dalga izi - "dev sonic dalgası" hissi
        world.spawnParticles(smokeType, true, centerX, pos.y + 1, centerZ, 2, 0.5, 0.6, 0.5, 0.02);
        world.spawnParticles(sweep, true, centerX, pos.y + 0.6, centerZ, 1, 0.3, 0.1, 0.3, 0);
    }

    // ---- 3) ÖNÜMÜZDEKİ MOBLARA HASAR + GERİ TEPME (sadece moblar, sadece önde) ----
    var nearby = world.getEntities(pos.x, pos.y + 1, pos.z, range + 2);

    for (var e = 0; e < nearby.length; e++)
    {
        var entity = nearby[e];

        if (entity.isSame(player) || entity.isPlayer() || !entity.isLivingBase())
        {
            continue; // oyuncuları ve oyuncunun kendisini hariç tut, sadece moblar
        }

        var ePos = entity.getPosition();
        var toEntX = ePos.x - pos.x;
        var toEntZ = ePos.z - pos.z;

        var forwardDist = toEntX * dirX + toEntZ * dirZ;    // ileri eksendeki mesafe
        var sideDist     = toEntX * perpX + toEntZ * perpZ; // koninin dışına taşma
        var heightDiff   = ePos.y - pos.y;

        if (forwardDist < 0.2 || forwardDist > range)
        {
            continue; // önümüzde değil ya da menzil dışı
        }

        var coneHalfWidth = 1.2 + forwardDist * 0.2; // mesafeyle birlikte genişleyen koni

        if (Math.abs(sideDist) > coneHalfWidth)
        {
            continue; // koninin dışında
        }

        if (heightDiff < -2.5 || heightDiff > 4)
        {
            continue; // çok aşağıda/yukarıda
        }

        entity.damageAs(player, damage); // oyuncu kaynaklı hasar (gerçekçi öldürme/loot ataması)
```
