# NPCPolat.js — yakinOyuncular() (satır 1340)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Komutan + SOHBET_MESAFE blok içindeki (aynı boyuttaki) oyuncular
function yakinOyuncular(c, player, uzak)
{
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

            if (mesafe(o.getPosition(), pos) <= uzak) alicilar.push(o);
        }
    }
    catch (err) {}

    return alicilar;
}
```
