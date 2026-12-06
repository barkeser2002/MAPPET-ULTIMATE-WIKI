# dovus.js — nowMs() (satır 49)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function nowMs() { try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return Date.now(); } }
```
