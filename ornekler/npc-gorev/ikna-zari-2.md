# Örnek: İkna zarı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ikna-zari.md) · [sonraki](ikna-zari-3.md)

## Kod (devamı)

```javascript
function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();

    if (st.getNumber(ANAHTAR) === 1) { soyle(p, "Geçebilirsin dedim ya, oyalanma."); return; }

    var kalan = Math.ceil((st.getNumber("ikna_bekle." + ANAHTAR) - Date.now()) / 60000);

    if (kalan > 0) { soyle(p, "Seninle konuşacak bir şeyim kalmadı. §8(" + kalan + " dk)"); return; }

    mappet.set("ikna." + p.getName(), String(npc.getUniqueId()));

    var ui = mappet.createUI(c, "handler").background();
    var satir = 0;

    ui.label("§6" + AD + " yolunu kesiyor.").rx(0.5, -110).ry(0.5, -62).wh(220, 14).labelAnchor(0.5, 0.5);

    for (var kimlik in YOLLAR)
    {
        var yol = YOLLAR[kimlik];
        var yazi = yol.yazi + " (%" + sans(yol, p) + ")";

        if (yol.bedel) yazi += " - " + yol.bedel.adet + " " + yol.bedel.ad;

        ui.button(yazi).id(kimlik).rx(0.5, -110).ry(0.5, -40 + satir * 24).wh(220, 20)
            .enabled(!yol.bedel || say(p, yol.bedel.id) >= yol.bedel.adet);
        satir++;
    }

    p.openUI(ui, true);
}

function bonus(yol, p)
{
    return Math.floor(p.getStates().getNumber(yol.yetenek));
}

// 1 her zaman kaybeder, 20 her zaman kazanır: şans %5 ile %95 arasındadır
function sans(yol, p)
{
    return Math.max(1, Math.min(19, 21 - yol.zorluk + bonus(yol, p))) * 5;
}
```
