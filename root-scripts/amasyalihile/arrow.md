# amasyalihile.js — arrow() (satır 435)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
// hedefin, oyuncunun baktigi yone gore okunu verir
function arrow(p, dx, dz)
{
    var target = Math.atan2(-dx, dz) * 180 / Math.PI;
    var rel = target - p.getYaw();

    rel = ((rel % 360) + 540) % 360 - 180;

    var idx = Math.round(rel / 45);

    idx = ((idx % 8) + 8) % 8;

    return ARROWS[idx];
}
```
