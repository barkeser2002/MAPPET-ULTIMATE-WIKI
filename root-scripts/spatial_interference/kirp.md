# spatial_interference.js — kirp() (satır 107)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function kirp(s)
{
    if (s === undefined || s === null) return "";

    return String(s).replace(/^\s+|\s+$/g, "");
}
```
