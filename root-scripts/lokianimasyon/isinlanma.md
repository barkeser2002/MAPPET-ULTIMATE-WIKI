# lokianimasyon.js — isinlanma() (satır 1071)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// I\u015f\u0131nlanma k\u0131v\u0131lc\u0131m\u0131: portal par\u00e7ac\u0131klar\u0131 + hafif ses
function isinlanma(world, x, y, z)
{
    par(world, "portal", x, y + 1.0, z, 26, 0.35, 0.7, 0.35, 0.6);
    par(world, "happyVillager", x, y + 1.0, z, 8, 0.4, 0.6, 0.4, 0.1);
    ses(world, "entity.endermen.teleport", x, y, z, 0.35, 1.5);
}
```
