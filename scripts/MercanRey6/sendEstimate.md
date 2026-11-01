# MercanRey6.js — sendEstimate() (satır 330)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendEstimate(player, estimate)
{
    player.send(estimate.name + " [" + estimate.className + "] -> " + estimate.action + " | " + estimate.confidence + "% | " + estimate.place);
    player.send("Yapabilecegi hamleler: " + estimate.possible);
    player.send("Bagli olasiliklar: " + connectionText(estimate.connections));
    player.send("Dusman/gerilim: " + estimate.enemies + " | Erisim: " + estimate.access);

    if (estimate.itemWarnings !== "yok")
    {
        player.send("Item kural penceresi: " + estimate.itemWarnings);
    }
}
```
