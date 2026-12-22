# zihingucu.js — clean() (satır 143)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function clean(s) { return String(s).replace(/\u00a7./g, "").replace(/[\r\n]+/g, " "); }
```
