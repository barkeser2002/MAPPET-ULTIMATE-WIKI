# npcherobrinewhitegoku.js — position() (satır 355)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function position(entity) {
    var p = entity.getPosition();
    return {x: Number(p.x), y: Number(p.y), z: Number(p.z)};
}
```
