# sez.js — nowMs() (satır 59)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  YARDIMCILAR
// =====================================================================
function nowMs() {
    try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return Date.now(); }
}
```
