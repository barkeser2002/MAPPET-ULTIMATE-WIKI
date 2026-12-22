# lokianimasyon.js — kopyaCak() (satır 1197)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek bir sahte kopya belirir (sadece efekt + ses)
function kopyaCak(p, k)
{
    var world = p.getWorld();

    isinlanma(world, k.x, k.y, k.z);
    ses(world, "entity.endermen.teleport", k.x, k.y, k.z, 0.5, 1.2 + Math.random() * 0.4);
    par(world, "fireworksSpark", k.x, k.y + 1.0, k.z, 14, 0.3, 0.6, 0.3, 0.1);
}
```
