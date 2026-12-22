# spatial_interference.js — kisalt() (satır 114)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function kisalt(s, n)
{
    s = String(s).replace(/[\r\n]+/g, " ");

    return s.length > n ? s.substring(0, Math.max(1, n - 1)) + "…" : s;
}
```
