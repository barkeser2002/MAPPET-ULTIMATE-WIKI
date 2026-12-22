# zihingucu.js — bondPending() (satır 560)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function bondPending(p)
{
    var q = jget("mz.breq." + nm(p));

    if (!q) return null;

    if (worldTime(p) - q.t > BOND_REQ_TICKS) return null;

    return q;
}
```
