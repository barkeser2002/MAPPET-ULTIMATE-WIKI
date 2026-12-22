# spawnpelerin.js — birim() (satır 184)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function birim(a)
{
    var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1;

    return [a[0] / l, a[1] / l, a[2] / l];
}
```
