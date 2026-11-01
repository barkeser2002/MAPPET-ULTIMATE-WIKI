# TelekinesiLal.js — trim() (satır 728)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) {
    return String(s || "").replace(/^\s+|\s+$/g, "");
}
```
