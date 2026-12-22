# soniclap.js — unleashSonicClap() (satır 101)

[← soniclap.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](unleashSonicClap-2.md) · [sonraki](unleashSonicClap-4.md)

```javascript
            var perpOffset = mappet.random(-maxPerp, maxPerp);
            var levelRoll = mappet.random(0, 1);
            // ayak seviyesi / baş seviyesi / nadiren biraz üstü - ASLA ayağın ALTI değil
            var yOffset = levelRoll < 0.45 ? 0 : (levelRoll < 0.9 ? 1 : 2);

            var bx = Math.floor(centerX + perpX * perpOffset + 0.5);
            var by = Math.floor(pos.y) + yOffset;
            var bz = Math.floor(centerZ + perpZ * perpOffset + 0.5);

            var state = world.getBlock(bx, by, bz);

            if (!state)
            {
                continue; // chunk yüklü değil
            }

            var blockId = state.getBlockId();

            if (blockBlacklist.indexOf(blockId) !== -1)
            {
                continue; // kırılmaz/özel blok
            }

            if (world.hasTileEntity(bx, by, bz))
            {
                continue; // sandık, fırın vb. tile entity'li bloklara dokunma
            }

            // Orijinal durumu sakla (10sn sonra birebir geri basılacak)
            destroyedBlocks.push({ x: bx, y: by, z: bz, state: state });

            world.removeBlock(bx, by, bz);

            world.spawnParticles(explodeType, false, bx + 0.5, by + 0.5, bz + 0.5, 3, 0.35, 0.35, 0.35, 0.05);
            world.spawnParticles(cloudType, false, bx + 0.5, by + 0.5, bz + 0.5, 4, 0.4, 0.3, 0.4, 0.03);

            if (mappet.random(0, 1) > 0.75) // sesi her blokta değil, aralıklarla çal
            {
                world.playSound("minecraft:entity.generic.explode", bx + 0.5, by + 0.5, bz + 0.5, 0.5, 1.3);
            }
        }
```
