# zincirkanca.js — chainBlocked() (satır 203)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

```javascript
function chainBlocked(world, a, b) {
    var trace = world.rayTraceBlock(a.x, a.y, a.z, b.x, b.y, b.z);
    return !!(trace && trace.isBlock());
}
```
