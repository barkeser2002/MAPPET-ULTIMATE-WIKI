# Grim.js — viewerCanTrack() (satır 464)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function viewerCanTrack(viewer, target) {
    if (!viewer || !target || viewer.isSame(target)) return false;
    if (viewer.getDimension() !== target.getDimension()) return false;

    try {
        var a = viewer.getPosition();
        var b = target.getPosition();
        var dx = Number(a.x) - Number(b.x);
        var dy = Number(a.y) - Number(b.y);
        var dz = Number(a.z) - Number(b.z);
        return dx * dx + dy * dy + dz * dz <= 256 * 256;
    } catch (e) {}

    return true;
}
```
