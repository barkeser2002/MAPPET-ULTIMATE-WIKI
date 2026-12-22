# Örnek: İkna zarı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ikna-zari-2.md) · [sonraki](ikna-zari-4.md)

## Kod (devamı)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var kimlik = String(ctx.getLast() || "");
    var yol = YOLLAR.hasOwnProperty(kimlik) ? YOLLAR[kimlik] : null;
    var st = p.getStates();

    if (!yol || st.getNumber(ANAHTAR) === 1 || st.getNumber("ikna_bekle." + ANAHTAR) > Date.now()) return;

    p.closeUI();

    if (yol.bedel && !al(p, yol.bedel.id, yol.bedel.adet)) return;

    var zar = 1 + Math.floor(Math.random() * 20);
    var ek = bonus(yol, p);
    var oldu = zar === 20 || (zar !== 1 && zar + ek >= yol.zorluk);

    p.send("§7Zar: §f" + zar + (ek ? " §7+ " + ek + " = §f" + (zar + ek) : "") + " §7/ gereken " + yol.zorluk +
        (oldu ? " §a(başarılı)" : " §c(başarısız)"));
    soyle(p, oldu ? yol.olur : yol.olmaz);
    p.playStaticSound(oldu ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 0.7, 1);

    if (oldu)
    {
        st.setNumber(ANAHTAR, 1);
        st.add(yol.yetenek, 1);                             // başaran yetenek gelişir
        return;
    }

    st.setNumber("ikna_bekle." + ANAHTAR, Date.now() + BEKLEME_DK * 60000);

    if (zar === 1) kizdir(c, p);
}

// Zar 1 gelirse NPC saldırır
function kizdir(c, p)
{
    var kimlik = String(mappet.get("ikna." + p.getName()) || "");
    var npc = kimlik ? c.getServer().getEntity(kimlik) : null;

    if (!npc) return;

    soyle(p, "§cBu kadarı fazla! Muhafızlar!");
    npc.setTarget(p);
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
}
```
