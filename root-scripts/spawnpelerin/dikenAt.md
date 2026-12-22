# spawnpelerin.js — dikenAt() (satır 516)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 2) DIKEN
function dikenAt(c, p, ayar)
{
    var w = p.getWorld();
    var pos = p.getPosition();

    kuyrugaEkle(p, { t: "dp", tt0: Number(w.getTotalTime()), x: pos.x, y: pos.y, z: pos.z, R: AYAR.dikenYaricap, dmg: AYAR.hasarDiken[ayar.dmg], hit: {}, d: 0, seed: Math.floor(Math.random() * 9999) });

    ses(w, "minecraft:entity.evocation_fangs.attack", pos.x, pos.y, pos.z, 1.0, 0.6);
    ses(w, "minecraft:entity.wither.break_block", pos.x, pos.y, pos.z, 0.6, 0.8);

    return true;
}
```
