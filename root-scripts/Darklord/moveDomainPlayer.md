# Darklord.js — moveDomainPlayer() (satır 2568)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function moveDomainPlayer(player, cx, y, cz, dx, dz, radius)
{
    var len = Math.sqrt(dx * dx + dz * dz);
    if (len < 0.01)
    {
        dx = 1.0;
        dz = 0.0;
        len = 1.0;
    }

    var x = cx + dx / len * radius;
    var z = cz + dz / len * radius;
    try { player.setPosition(x, y, z); } catch (e1) {}
    try { player.setFallDistance(0); } catch (e2) {}
}
```
