# DwayneItem.js — npcIzle() (satır 477)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
function npcIzle(c, npc, p, snbt, baslangic)
{
    var son = { x: baslangic.x, y: baslangic.y, z: baslangic.z };
    var bitis = Date.now() + IZLEME_SURE_MS;
    var onceki = -2;

    var takip = { gorulduMu: false };

    if (DEBUG) bilgi(p, "§7[Envanter-debug] NPC izlemesi başladı, can: " + npc.getHp());

    function adim(ctx)
    {
        var d = npcDurumu(npc, takip);

        if (DEBUG && d !== onceki) { bilgi(p, "§7[Envanter-debug] NPC durumu: " + d + " (-1 bilinmiyor, 0 yaşıyor, 1 öldü)"); onceki = d; }

        if (d === -1)
        {
            mappet.getLogger().error("envanter_npc: NPC olum durumu okunamadi, izleme durdu.");
            if (DEBUG) bilgi(p, "§c[Envanter-debug] NPC'nin ölüm durumu okunamıyor. Eşya bu yüzden düşmez.");

            return;
        }

        if (d === 1)
        {
            // Elindeki esyayi NPC'den de sil: NPC'nin kendi dususu varsa cift olmasin
            try { npc.setMainItem(mappet.createItem(mappet.createCompound("{}"))); } catch (e) {}

            esyayiYereBirak(ctx, p, son, snbt);

            return;
        }

        son = npcKonumu(npc, son);

        if (Date.now() >= bitis) return;

        ctx.scheduleScript(IZLEME_TICK, adim);
    }

    c.scheduleScript(IZLEME_TICK, adim);
}
```
