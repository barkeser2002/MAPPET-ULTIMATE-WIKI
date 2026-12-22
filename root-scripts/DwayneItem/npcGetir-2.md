# DwayneItem.js — npcGetir() (satır 524)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](npcGetir.md)

```javascript
    // Sana doğru baksın
    try
    {
        var yaw = Math.atan2(fx, -fz) * 180 / Math.PI;

        npc.setRotations(0, yaw, yaw);
    }
    catch (err) {}

    try { npc.setKillable(true); } catch (err) {}

    npcIzle(c, npc, p, durum(st, K_ESYA), npcKonumu(npc, { x: x, y: pos.y, z: z }));

    bilgi(p, "§a[Envanter] NPC geldi: §f" + hedefAd + " §7görünümünde, elinde §f" + durum(st, K_ESYAAD) + "§7.");

    secimiTemizle(st);   // sıradaki çalıştırmada yeniden envanter açılır
}
```
