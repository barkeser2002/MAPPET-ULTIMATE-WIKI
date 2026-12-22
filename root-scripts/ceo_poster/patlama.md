# ceo_poster.js — patlama() (satır 118)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function patlama(pl)
{
    var q = pl.getPosition();
    parca(pl, "fireworksSpark", q.x, q.y + 2.2, q.z, 120, 0.6, 0.6, 0.6, 0.25);
    parca(pl, "totem", q.x, q.y + 1.2, q.z, 80, 0.5, 0.8, 0.5, 0.6);
    ses(pl, "minecraft:entity.firework.blast", 1.2, 1.0);
    ses(pl, "minecraft:entity.firework.twinkle", 1.0, 1.0);
}
```
