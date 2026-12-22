# Örnek: Yakındaki NPC'ler aracı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](yakindaki-npcler-2.md) · [sonraki](yakindaki-npcler-4.md)

## Kod (devamı)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var is = String(ctx.getLast() || "");

    if (is === "" || is === "liste" || is === "durum") return;              // liste seçimi ve yazı kutusu

    var veri = ctx.getData();
    var sira = veri.getInt("liste.index");
    var kimlikler = JSON.parse(String(mappet.get("npcler." + p.getName()) || "[]"));
    var npc = kimlikler[sira] ? c.getServer().getEntity(kimlikler[sira]) : null;

    if (!npc) { p.send("§7Bu NPC artık yok, liste yenilendi."); ac(c, p, "", ""); return; }

    var n = npc.getPosition(), y = p.getPosition();

    if (is === "git") { p.closeUI(); p.setPosition(n.x, n.y, n.z); return; }

    if (is === "getir") npc.setPosition(y.x, y.y, y.z);
    if (is === "iyi") npc.setHp(npc.getMaxHp());

    if (is === "uygula")
    {
        var durum = String(veri.getString("durum")).trim();

        npc.setNpcState(durum);                                             // böyle bir durum yoksa "default" durumuna döner
    }

    if (is === "sil")
    {
        var anahtar = "npcsil." + p.getName() + "." + kimlikler[sira];

        if (Date.now() - Number(mappet.get(anahtar) || 0) > 4000)           // yanlış tıklamaya karşı iki aşamalı
        {
            mappet.set(anahtar, Date.now());
            p.send("§e" + npc.getNpcId() + " silinecek. Emin isen 4 saniye içinde bir daha bas.");
            return;
        }

        npc.remove();
        ac(c, p, "", kimlikler[sira]);
        return;
    }

    ac(c, p, kimlikler[sira], "");
}
```
