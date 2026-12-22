# mask.js — isMask() (satır 198)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function isMask(s)
{
    try { return !!(s && !s.isEmpty() && s.hasData() && s.getData().has(TAG)); }
    catch (e) { return false; }
}
```
