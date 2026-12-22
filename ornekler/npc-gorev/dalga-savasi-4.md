# Örnek: Dalga savaşı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](dalga-savasi-3.md) · [sonraki](dalga-savasi-5.md)

## Kod (devamı)

```javascript
function bitir(c, s, kazandi)
{
    var kalan = yasayanlar(c, s.dusman), ekip = savunanlar(c);

    for (var i = 0; i < kalan.length; i++) c.getServer().getEntity(kalan[i]).remove();

    yaz(null);

    if (!kazandi) { c.send("§4⚔ Savunma düştü, haydutlar köyü yağmaladı."); return; }

    c.send("§a⚔ Köy kurtuldu! Savunanlar: §f" + ekip.map(function (p) { return p.getName(); }).join(", "));

    for (var j = 0; j < ekip.length; j++)
    {
        ekip[j].giveItem(mappet.createItem(ODUL.esya, ODUL.adet), true, true);
        ekip[j].addXp(ODUL.xp);
        ekip[j].getStates().add("dalga_zaferi", 1);
        ekip[j].playStaticSound("minecraft:ui.toast.challenge_complete", 1, 1);
    }
}

function durdur(c)
{
    var s = oku();

    if (s) bitir(c, s, false);
}

// Savaşın ortasında sunucu kapanırsa kalan dalga düşmanları kendini siler
function artik(c)
{
    var npc = c.getSubject();

    if (npc.getEntityData().getInt("dalga") === 1 && !oku()) npc.remove();
}

function yasayanlar(c, liste)
{
    return liste.filter(function (id)
    {
        var v = c.getServer().getEntity(id);

        return v && v.getHp() > 0;
    });
}

function savunanlar(c)
{
    var hepsi = c.getServer().getAllPlayers(), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), y = p.getPosition();
        var dx = y.x - MERKEZ.x, dz = y.z - MERKEZ.z;

        if (p.getHp() > 0 && p.getGameMode() !== 3 && p.getDimension() === 0 && dx * dx + dz * dz <= MERKEZ.r * MERKEZ.r) sonuc.push(p);
    }

    return sonuc;
}

function herkese(ekip, metin)
{
    for (var i = 0; i < ekip.length; i++) ekip[i].sendActionBar(metin);
}
```
