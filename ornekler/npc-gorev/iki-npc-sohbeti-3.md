# Örnek: Kendi aralarında konuşan NPC'ler

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](iki-npc-sohbeti-2.md) · [sonraki](iki-npc-sohbeti-4.md)

## Kod (devamı)

```javascript
function satir(c)
{
    var npc = c.getSubject();

    if (!npc || npc.getHp() <= 0) return;

    var on = "sohbet." + npc.getUniqueId();
    var sohbet = SOHBETLER[Number(mappet.get(on + ".hangi"))];
    var i = Number(mappet.get(on + ".satir"));
    var esi = esiniBul(c, npc);
    var kitle = dinleyenler(c, npc);

    // Dinleyen kalmadıysa, eşi öldüyse ya da kavga çıktıysa sohbet yarıda kesilir
    if (!sohbet || i >= sohbet.length || !esi || kitle.length === 0 || npc.getTarget()) return;

    var konusan = sohbet[i].kim === 0 ? npc : esi;

    for (var j = 0; j < kitle.length; j++)
    {
        kitle[j].send("§e" + ADLAR[sohbet[i].kim] + ": §f" + sohbet[i].soz);
    }

    konusan.swingArm();
    mappet.set(on + ".satir", i + 1);
    c.scheduleScript("satir", sohbet[i].bekle);
}

function dinleyenler(c, npc)
{
    var y = npc.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, DUYMA);
    var sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (hepsi.get(i).isPlayer()) sonuc.push(hepsi.get(i));
    }

    return sonuc;
}

function esiniBul(c, npc)
{
    var y = npc.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, 8);

    for (var i = 0; i < hepsi.size(); i++)
    {
        var v = hepsi.get(i);

        if (v.isNPC() && String(v.getNpcId()) === ESI && v.getHp() > 0) return v;
    }

    return null;
}
```

## Ayarlar

- `ESI`: ikinci NPC'nin kimliği.
- `SOHBETLER`: satırlar; `kim` 0 ya da 1, `bekle` tik cinsinden.
- `ARA_SN`: iki sohbet arası.
