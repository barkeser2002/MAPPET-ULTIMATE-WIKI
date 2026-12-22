# Örnek: Ganimet paylaşımı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ganimet-paylasimi.md) · [sonraki](ganimet-paylasimi-3.md)

## Kod (devamı)

```javascript
function hasar(c)
{
    var npc = c.getSubject(), vuran = c.getObject();

    if (!npc || !npc.isNPC() || !vuran || !vuran.isPlayer()) return;
    if (!BOSSLAR.hasOwnProperty(String(npc.getNpcId()))) return;

    // Bu tetikleyici can düşmeden önce çalışır: kalan candan fazlası sayılmaz
    var miktar = Math.min(Number(c.getValue("damage")), npc.getHp());
    var veri = npc.getEntityData();

    if (npc.getHp() >= npc.getMaxHp()) veri.remove("katki");        // canı dolu: yeni savaş, eski hasarlar silinir

    var katki = veri.getCompound("katki");
    var ad = String(vuran.getName());

    katki.setDouble(ad, katki.getDouble(ad) + miktar);
    veri.setCompound("katki", katki);
}

function oldu(c)
{
    var npc = c.getSubject();
    var boss = npc && npc.isNPC() ? BOSSLAR[String(npc.getNpcId())] : null;

    if (!boss) return;

    var sira = siralama(npc.getEntityData().getCompound("katki"));
    var sunucu = c.getServer();

    if (sira.length === 0) return;

    c.send("§6§l" + boss.ad + " yenildi! §r§7En çok hasar verenler:");

    for (var i = 0; i < sira.length; i++)
    {
        var k = sira[i];

        if (i < 3) c.send(["§e1. ", "§72. ", "§63. "][i] + "§f" + k.ad + " §7" + Math.round(k.hasar) + " (%" + Math.round(k.pay * 100) + ")");
        if (k.pay < EN_AZ_ORAN || !sunucu.isOnline(k.ad)) continue;

        dagit(c, sunucu.getPlayer(k.ad), k.pay, i === 0, boss, npc.getPosition());
    }
}
```
