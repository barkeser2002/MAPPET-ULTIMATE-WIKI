# npcherobrinewhitegoku.js — formation() (satır 391)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function formation(p, yaw, index, back) {
    var side = index % 2 === 0 ? -0.9 : 0.9;
    var row = Math.floor(index / 2);
    var depth = back ? -2.2 - row * 1.6 : (row === 0 ? 0.9 : -0.9);
    return {x: p.x + Math.cos(yaw) * side - Math.sin(yaw) * depth,
        y: p.y, z: p.z + Math.sin(yaw) * side + Math.cos(yaw) * depth};
}
```
