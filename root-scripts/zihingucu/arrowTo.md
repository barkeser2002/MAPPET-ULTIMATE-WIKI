# zihingucu.js — arrowTo() (satır 171)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function arrowTo(p, tpos)
{
    var pp = p.getPosition(), dx = tpos.x - pp.x, dz = tpos.z - pp.z;
    var yawTo = Math.atan2(-dx, dz) * 180 / Math.PI;
    var rel = yawTo - p.getYaw();

    while (rel > 180) rel -= 360;
    while (rel < -180) rel += 360;

    var idx = Math.round(rel / 45);

    if (idx < 0) idx += 8;

    return ARROWS[idx % 8];
}
```
