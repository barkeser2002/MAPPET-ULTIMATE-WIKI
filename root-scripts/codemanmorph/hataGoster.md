# codemanmorph.js — hataGoster() (satır 304)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(p, m) {
    try { p.sendTitleDurations(2, 30, 10); p.sendTitle("§4§lSISTEM"); p.sendSubtitle("§c" + m); } catch (e) {}
    try { var pos = p.getPosition(); p.playSound("minecraft:entity.villager.no", pos.x, pos.y, pos.z, 1.0, 0.6); } catch (e2) {}
}
```
