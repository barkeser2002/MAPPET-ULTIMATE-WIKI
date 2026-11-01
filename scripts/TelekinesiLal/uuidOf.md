# TelekinesiLal.js — uuidOf() (satır 708)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function uuidOf(e) {
    try { return String(e.getUniqueId()); } catch (err) { return ""; }
}
```
