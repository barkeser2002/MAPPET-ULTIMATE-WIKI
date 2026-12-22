# Örnek: Günlük programı olan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](gunluk-program.md) · [sonraki](gunluk-program-3.md)

## Kod (devamı)

```javascript
function simdikiIs(dunya)
{
    var saat = (dunya.getTime() / 1000 + 6) % 24;
    var sonuc = PROGRAM[PROGRAM.length - 1];        // ilk satırdan önceki saatler dünün son işidir

    for (var i = 0; i < PROGRAM.length; i++)
    {
        if (saat >= PROGRAM[i].saat) sonuc = PROGRAM[i];
    }

    return sonuc;
}

function tik(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var is = simdikiIs(c.getWorld());
    var on = "program." + npc.getUniqueId();
    var yas = npc.getTicks();
    var yenidenYuklendi = yas < Number(mappet.get(on + ".yas") || 0);     // yürüyüş görevi bölgeyle birlikte silinir

    mappet.set(on + ".yas", yas);

    if (yenidenYuklendi || String(mappet.get(on) || "") !== is.is)
    {
        mappet.set(on, is.is);
        mappet.set(on + ".basla", Date.now());
        mappet.set(on + ".vardi", false);

        npc.clearEntityPatrols();
        npc.addEntityPatrol(is.x, is.y, is.z, HIZ, true, null);
        return;
    }

    if (mappet.get(on + ".vardi") === true) return;

    var y = npc.getPosition();
    var dx = y.x - (is.x + 0.5), dz = y.z - (is.z + 0.5);

    if (dx * dx + dz * dz < 6.25 && Math.abs(y.y - is.y) < 3)
    {
        mappet.set(on + ".vardi", true);
    }
    else if (Date.now() - Number(mappet.get(on + ".basla")) > GEC_KALMA_SN * 1000)
    {
        npc.setPosition(is.x + 0.5, is.y, is.z + 0.5);
        mappet.set(on + ".vardi", true);
    }
}

function tikla(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var is = simdikiIs(c.getWorld());

    p.send("§6[" + AD + "] §f" + is.soz + " §8(şu an " + is.is + ")");
}
```
