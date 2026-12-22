# NPCPolat.js — askerGonder() (satır 1073)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function askerGonder(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var bots = getBots(c);

    if (bots.length === 0) return;

    // Mesajı alacaklar: komutan + ASKER_MESAFE blok içindeki (aynı boyuttaki) tüm oyuncular
    var alicilar = [player];
    var pos = player.getPosition();
    var boyut = null;

    try { boyut = player.getWorld().getDimensionId(); } catch (err) {}

    try
    {
        var liste = c.getServer().getAllPlayers();

        for each (var o in liste)
        {
            if (o.isSame(player)) continue;

            try
            {
                if (boyut !== null && o.getWorld().getDimensionId() !== boyut) continue;
            }
            catch (err) {}

            if (mesafe(o.getPosition(), pos) <= ASKER_MESAFE) alicilar.push(o);
        }
    }
    catch (err) {}

    for (var a = 0; a < alicilar.length; a++)
    {
        for (var i = 0; i < bots.length; i++)
        {
            alicilar[a].send("§f<§aBotV" + (i + 1) + "§f> §eBUYURUN KOMUTANIM!");
        }

        alicilar[a].send("§7(" + bots.length + " asker hazır)");
    }
}
```
