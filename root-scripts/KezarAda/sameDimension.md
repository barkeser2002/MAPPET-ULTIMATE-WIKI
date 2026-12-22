# KezarAda.js — sameDimension() (satır 841)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function sameDimension(a, b)
{
    try { if (a.getDimension && b.getDimension) return a.getDimension() === b.getDimension(); } catch (e) {}
    return true;
}
```
