# Darklord.js — moveDomainTargetInside() (satır 2134)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function moveDomainTargetInside(player, domain)
{
    var pos = player.getPosition();
    var cx = Number(domain.x);
    var cz = Number(domain.z);
    var floorY = Number(domain.y);
    var h = Number(domain.height || DOMAIN_HEIGHT);
    var dx = pos.x - cx;
    var dz = pos.z - cz;
    var dist = Math.sqrt(dx * dx + dz * dz);
    var safeY = clampNumber(pos.y, floorY + 1.0, floorY + h - 2.0);
    var safeR = Math.min(dist, Number(domain.radius || DOMAIN_RADIUS) - 6.0);
    if (safeR < 2.4) safeR = 2.4;

    moveDomainPlayer(player, cx, safeY, cz, dx, dz, safeR);
}
```
