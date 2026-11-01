# Ae.js — escapeNbtString() (satır 785)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function escapeNbtString(value)
{
    return String(value == null ? "" : value).replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
}
```
