# Örnek: Eskort görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](eskort-gorevi-2.md) · [sonraki](eskort-gorevi-4.md)

## Kod (devamı)

```javascript
function tik(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var veri = npc.getEntityData();
    var ad = String(veri.getString("eskort"));

    if (!ad)
    {
        // Eskort sırasında ölüp yeniden doğan kervancı "takip" durumunda gelir: yerine gönder
        if (String(npc.getNpcState()) === "takip") yerineDon(npc);
        return;
    }

    var sunucu = c.getServer();
    var p = sunucu.isOnline(ad) ? sunucu.getPlayer(ad) : null;

    if (Date.now() > veri.getDouble("bitis")) { bitir(c, npc, p, false, "Hava karardı, bugün olmayacak."); return; }

    var yakin = p && p.getHp() > 0 && p.getDimension() === npc.getDimension() && p.isEntityInRadius(npc, KOPMA);

    if (!yakin)
    {
        var kopuk = veri.getInt("kopuk") + 1;               // tik saniyede 2 kez çalışır

        veri.setInt("kopuk", kopuk);

        if (p) p.sendActionBar("§cKervancıdan uzaklaştın! " + Math.max(0, KOPMA_SN - Math.floor(kopuk / 2)));
        if (kopuk >= KOPMA_SN * 2) bitir(c, npc, p, false, "Tek başıma gidemem, geri dönüyorum!");
        return;
    }

    veri.setInt("kopuk", 0);

    var y = npc.getPosition();
    var kalan = uzaklik(y, HEDEF);

    if (kalan <= HEDEF.r) { bitir(c, npc, p, true, "Vardık! Sensiz bu yolu aşamazdım."); return; }

    p.sendActionBar("§e" + AD + " §c" + Math.ceil(npc.getHp()) + "❤ §7| §f" + Math.round(kalan) + " m");
    pusuKur(c, npc, p, veri, y);
}
```
