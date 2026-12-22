# Örnek: Bilmece soran NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](bilmece-soran-npc-2.md) · [sonraki](bilmece-soran-npc-4.md)

## Kod (devamı)

```javascript
function sohbet(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var o = oku(p);

    if (!o) return;                                         // bu oyuncunun açık bilmecesi yok

    var y = p.getPosition();
    var dx = y.x - o.x, dy = y.y - o.y, dz = y.z - o.z;

    if (Date.now() > o.bitis || dx * dx + dy * dy + dz * dz > UZAKLIK * UZAKLIK)
    {
        kapat(p);                                           // uzaklaştı ya da süresi doldu: mesaj normal gitsin
        p.send("§7Bilmece yarım kaldı.");
        return;
    }

    var st = p.getStates();
    var b = BILMECELER[st.getNumber("bilmece.sira")];
    var yanit = sadelestir(c.getValue("message"));

    c.cancel();                                             // cevap başkalarına görünmez

    for (var i = 0; i < b.cevap.length; i++)
    {
        if (sadelestir(b.cevap[i]) !== yanit) continue;

        kapat(p);
        st.add("bilmece.sira", 1);
        p.addXp(30);
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
        soyle(p, "§aDoğru! §fSıradakine hazır olunca bana dokun.");
        return;
    }

    o.hak--;

    if (o.hak <= 0)
    {
        kapat(p);
        soyle(p, "§cYanlış. Hakkın bitti, düşün de öyle gel.");
        return;
    }

    mappet.set("bilmece." + p.getName(), JSON.stringify(o));
    soyle(p, "§cYanlış. §f" + (o.hak === 1 ? "Son hakkın. İpucu: " + b.ipucu : o.hak + " hakkın kaldı."));
}
```
