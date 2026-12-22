# KezarAda.js — stripColor() (satır 912)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function stripColor(s)
{
    return String(s || "").replace(/\u00a7./g, "");
}
```
