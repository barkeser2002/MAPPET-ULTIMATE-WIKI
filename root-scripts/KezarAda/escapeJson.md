# KezarAda.js — escapeJson() (satır 917)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function escapeJson(s)
{
    return String(s || "").replace(/\\/g, "\\\\").replace(/\"/g, "\\\"");
}
```
