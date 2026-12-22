# Titanpoweramasyali.js — prange() (satır 442)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function prange(X, key, total, per)
{
    var pages = Math.max(1, Math.ceil(total / per));
    var cur = clamp(X.v.pn[key] || 0, 0, pages - 1);

    X.v.pn[key] = cur;

    return {from: cur * per, to: Math.min(total, cur * per + per), pages: pages, cur: cur, total: total};
}
```
