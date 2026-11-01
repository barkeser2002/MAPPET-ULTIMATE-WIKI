# Darklord.js — bloodDirectionTo() (satır 1876)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function bloodDirectionTo(player, mark)
{
    var pp = player.getPosition();
    var dx = Number(mark.x) - pp.x;
    var dz = Number(mark.z) - pp.z;
    var len = Math.sqrt(dx * dx + dz * dz);
    if (len < 0.001) return { arrow: "\u25cf", text: "tam ustunde" };

    dx /= len;
    dz /= len;

    var yaw = 0;
    try { yaw = player.getYaw() * Math.PI / 180; } catch (e1) {}

    var fwdX = -Math.sin(yaw);
    var fwdZ = Math.cos(yaw);
    var rightX = -Math.cos(yaw);
    var rightZ = -Math.sin(yaw);
    var f = dx * fwdX + dz * fwdZ;
    var r = dx * rightX + dz * rightZ;
    var angle = Math.atan2(r, f);
    var sector = Math.round(angle / (Math.PI / 4));
    if (sector < 0) sector += 8;
    sector = sector % 8;

    var arrows = ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"];
    var labels = ["onunde", "sag onunde", "saginda", "sag arkanda", "arkanda", "sol arkanda", "solunda", "sol onunde"];
    return { arrow: arrows[sector], text: labels[sector] };
}
```
