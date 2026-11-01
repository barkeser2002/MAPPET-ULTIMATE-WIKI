# Lal2.js — trim() (satır 500)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) {
    return String(s || "").replace(/^\s+|\s+$/g, "");
}
```
