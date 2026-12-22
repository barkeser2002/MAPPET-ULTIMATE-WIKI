# knullarmy.js — spawnOne() (satır 478)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnOne(c, w, a, owner, r)
{
    var ang = Math.random() * 6.2832;
    var rad = 1.2 + Math.random() * 2.8;
    var x = r.x + Math.cos(ang) * rad;
    var z = r.z + Math.sin(ang) * rad;
    var gy = groundY(w, x, r.y, z);

    if (gy === null) return false;

    var type = r.queue.shift();
    var T = TYPES[type];

    c.executeCommand("summon minecraft:" + T.entity + " " + x.toFixed(2) + " " + gy + " " + z.toFixed(2) + " " + soldierNBT(type, owner));

    // yükseliş efekti
    for (var k = 0; k < 6; k++)
    {
        acfx(c, x + (Math.random() - 0.5) * 0.6, gy + k * 0.35, z + (Math.random() - 0.5) * 0.6, k % 2 ? C_RED : C_BLACK);
    }

    ap(c, "largesmoke", x, gy + 0.2, z, 0, 0.05, 0, 0.04, 6);
    r.spawned++;

    return true;
}
```
