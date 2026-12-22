# Titanpoweramasyali.js — clip() (satır 45)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function clip(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, n - 3) + "..." : s;
}
```
