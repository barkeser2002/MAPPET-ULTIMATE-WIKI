# doom.js — snbtYazi() (satır 2168)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function snbtYazi(s) { return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"'; }
```
