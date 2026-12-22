# soniclap.js — unleashSonicClap() (satır 101)

[← soniclap.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](unleashSonicClap.md) · [sonraki](unleashSonicClap-3.md)

```javascript
    for (var ring = 0; ring < 16; ring++)
    {
        var angle = (ring / 16) * Math.PI * 2;
        var rx = originX + Math.cos(angle) * 1.4;
        var rz = originZ + Math.sin(angle) * 1.4;
        world.spawnParticles(sweep, true, rx, originY, rz, 1, 0, 0, 0, 0);
    }

    // ---- 2) ÖNÜMÜZDEKİ 20 BLOKLUK ZİNCİR - KÜÇÜK RASTGELE PATLAMALAR ----
    var destroyedBlocks = []; // {x,y,z,state} -> 10. saniyede geri basılacak

    var blockBlacklist = [
        "minecraft:air", "minecraft:bedrock", "minecraft:barrier",
        "minecraft:water", "minecraft:flowing_water",
        "minecraft:lava", "minecraft:flowing_lava",
        "minecraft:portal", "minecraft:end_portal", "minecraft:end_portal_frame",
        "minecraft:command_block", "minecraft:chain_command_block",
        "minecraft:repeating_command_block", "minecraft:mob_spawner"
    ];

    for (var d = 1; d <= range; d++)
    {
        var centerX = pos.x + dirX * d;
        var centerZ = pos.z + dirZ * d;

        // Mesafe arttıkça hafifçe genişleyen, rastgele dağılan patlama noktaları
        var maxPerp = 0.6 + d * 0.09;
        var candidateCount = Math.floor(mappet.random(2, 5)); // 2-4 aday nokta

        for (var i = 0; i < candidateCount; i++)
        {
            // %78 kırılsın, geri kalanı boş kalsın -> dağınık/organik görünüm
            if (mappet.random(0, 1) > 0.78)
            {
                continue;
            }
```
