# simbiyort.js — eyes() (satır 636)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function eyes(host, hot)
{
    var yaw = host.getYaw() * 0.017453;
    var fxv = -Math.sin(yaw), fzv = Math.cos(yaw);
    var rx = Math.cos(yaw), rz = Math.sin(yaw);
    var y = host.isSneaking() ? 1.27 : 1.62;
    var col = hot ? C_HOT : C_EYE;

    for (var side = -1; side <= 1; side += 2)
    {
        cfx(host, fxv * 0.28 + rx * 0.14 * side, y, fzv * 0.28 + rz * 0.14 * side, col);
    }
}
```
