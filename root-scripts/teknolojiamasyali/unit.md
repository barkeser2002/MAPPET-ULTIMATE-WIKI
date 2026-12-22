# teknolojiamasyali.js — unit() (satır 112)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function unit(v)
{
    var len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);

    if (len < 0.001) return null;

    return { x: v.x / len, y: v.y / len, z: v.z / len };
}
```
