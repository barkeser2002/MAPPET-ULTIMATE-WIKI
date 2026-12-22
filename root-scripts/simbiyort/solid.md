# simbiyort.js — solid() (satır 122)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function solid(w, x, y, z)
{
    var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    return w.getBlock(X, Y, Z).hasCollision(w, X, Y, Z);
}
```
