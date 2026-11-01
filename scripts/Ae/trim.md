# Ae.js — trim() (satır 152)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(value)
{
    return String(value == null ? "" : value).replace(/^\s+|\s+$/g, "");
}
```
