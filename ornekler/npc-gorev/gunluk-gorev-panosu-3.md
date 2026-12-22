# Örnek: Günlük görev panosu

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](gunluk-gorev-panosu-2.md) · [sonraki](gunluk-gorev-panosu-4.md)

## Kod (devamı)

```javascript
// Gün değiştiyse oyuncunun sayaçlarını siler
function kayit(p)
{
    var st = p.getStates();

    if (st.getNumber("pano.gun") !== bugun())
    {
        st.resetMasked("pano.*");
        st.setNumber("pano.gun", bugun());
    }

    return st;
}

function olum(c)
{
    var olen = c.getSubject(), vuran = c.getObject();

    if (olen && vuran && vuran.isPlayer()) say(vuran, "olum", String(olen.isNPC() ? olen.getNpcId() : olen.getEntityId()));
}

function kir(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getGameMode() === 1) return;               // yaratıcı modda sayma

    var blok = String(c.getValue("block"));

    if (blok === "minecraft:wheat" && c.getValue("meta") !== 7) return;     // yalnız olgun buğday

    say(p, "kir", blok);
}

function say(p, tur, kimlik)
{
    var liste = bugunkuler();

    for (var i = 0; i < liste.length; i++)
    {
        var g = liste[i];

        if (g.tur !== tur || g.hedef.indexOf(kimlik) < 0) continue;

        var st = kayit(p);

        if (st.getNumber("pano." + i + ".sayi") >= g.adet) continue;

        var n = st.add("pano." + i + ".sayi", 1);

        p.sendActionBar((n >= g.adet ? "§a✔ " : "§e") + g.yazi + " §7" + n + "/" + g.adet);

        if (n >= g.adet) p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1.4);
    }
}

function pano(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (c.getValue("x") !== PANO.x || c.getValue("y") !== PANO.y || c.getValue("z") !== PANO.z) return;
    if (String(c.getValue("hand")) === "off") return;       // tıklama her el için bir kez gelir

    ac(c, p);
}
```
