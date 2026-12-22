# KezarAda.js — sameEntity() (satır 847)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function sameEntity(a, b)
{
    if (!a || !b) return false;
    if (a === b) return true;
    return normalizeCmd(getName(a)) === normalizeCmd(getName(b));
}
```
