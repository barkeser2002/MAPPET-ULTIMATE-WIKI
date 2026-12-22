# mask.js — sameWorld() (satır 230)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function sameWorld(a, b)
{
    try { return a.getDimension() === b.getDimension(); }
    catch (e) { return true; }
}
```
