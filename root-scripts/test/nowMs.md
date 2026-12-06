# test.js — nowMs() (satır 154)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GENEL YARDIMCILAR
// =====================================================================
function nowMs() {
    try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return 0; }
}
```
