# Darklord.js — moveDomainTargetOutside() (satır 2151)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function moveDomainTargetOutside(player, domain)
{
    var pos = player.getPosition();
    var cx = Number(domain.x);
    var cz = Number(domain.z);
    var floorY = Number(domain.y);
    var h = Number(domain.height || DOMAIN_HEIGHT);
    var dx = pos.x - cx;
    var dz = pos.z - cz;
    var safeY = clampNumber(pos.y, floorY + 1.0, floorY + h - 2.0);

    moveDomainPlayer(player, cx, safeY, cz, dx, dz, Number(domain.radius || DOMAIN_RADIUS) + 5.6);
}
```
