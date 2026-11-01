# CircuitNoWayOut.js — main() (satır 1)

[← CircuitNoWayOut.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var shazd = c.getServer().getPlayer("shazd");

    if (shazd == null)
    {
        return;
    }

    var p = player.getPosition();
    var s = shazd.getPosition();

    var dx = p.x - s.x;
    var dy = p.y - s.y;
    var dz = p.z - s.z;

    var distanceSq = dx * dx + dy * dy + dz * dz;

    if (distanceSq > 30 * 30)
    {
        player.setPosition(s.x, s.y, s.z);
    }
}
```
