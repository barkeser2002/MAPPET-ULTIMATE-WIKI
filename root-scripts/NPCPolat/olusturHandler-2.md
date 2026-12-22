# NPCPolat.js — olusturHandler() (satır 2813)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](olusturHandler.md)

```javascript
    for (var i = 0; i < adet; i++)
    {
        // Askeri dizilim: SIRA_BOT'lu sıralar, her sıra bir öncekinin ARKASINDA (daha ileride)
        var s = dizilim(i, adet);
        var ileri = SPAWN_ONU + s.satir * ARALIK;
        var x = pos.x + fx * ileri + yx * s.lat;
        var z = pos.z + fz * ileri + yz * s.lat;
        var npc = world.spawnNpc(NPC_ID, x, pos.y, z);

        if (npc !== null && npc !== undefined)
        {
            raw += (raw.length > 0 ? ";" : "") + npc.getUniqueId();
            olusan++;

            // Spawn olunca komutana (sana) doğru baksın: her bot kendi konumundan sana döner
            try
            {
                var bakX = pos.x - x;
                var bakZ = pos.z - z;
                var bakYaw = (Math.abs(bakX) > 0.001 || Math.abs(bakZ) > 0.001)
                    ? Math.atan2(-bakX, bakZ) * 180 / Math.PI
                    : yaw;

                // setRotations(pitch, yaw, yawHead)
                npc.setRotations(0, bakYaw, bakYaw);
            }
            catch (err) {}

            // Botu Düzenle > Morph Ekle'de seçilen morph (örn. tavşan)
            if (morphSnbt.length > 0) botaMorphVer(npc, morphSnbt);

            // Botu Düzenle'de seçilen skin (morph'un üstüne uygulanır)
            if (skinYolu.length > 0) skinUygula(npc, skinYolu);

            // Seçilen eşya elinde, zırhlar üzerinde hazır gelsin
            botaKitVer(npc, kit);
        }
    }

    states.setString(KEY_BOTS, raw);
    player.send("§a" + olusan + " bot " + SIRA_BOT + "'lü sıralar halinde dizildi! Komutlar: takip!  dur!  koruma!  saldir! isim  imha!");

    try { player.closeUI(); } catch (err) {}
}
```
