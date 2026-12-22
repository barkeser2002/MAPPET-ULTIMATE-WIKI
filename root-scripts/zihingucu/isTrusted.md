# zihingucu.js — isTrusted() (satır 266)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function isTrusted(owner, name) { return trustList(owner).indexOf(name) >= 0 || bondName(owner) === name; }
```
