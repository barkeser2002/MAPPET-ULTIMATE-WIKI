# VoidMultitoolPolat.js — koru() (satır 118)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hasar korumasi: dusme/bogulma vb. hasari engeller (direnc 255 = tam bagisiklik) + dusme mesafesi sifirlanir
function koru(c, player, sn)
{
    try { player.setFallDistance(0); } catch (err) {}

    try { c.executeCommand("/effect " + player.getName() + " minecraft:resistance " + sn + " 255 true"); }
    catch (err2) { hataYaz("koru", err2); }
}
```
