# uzaytasi.js — tOku() (satır 2236)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function tOku(data, k, mn, mx, varsayilan)
{
    return Math.max(mn, Math.min(mx, data.has(k) ? Number(data.getInt(k)) : varsayilan));
}
```
