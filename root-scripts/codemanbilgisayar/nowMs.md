# codemanbilgisayar.js — nowMs() (satır 158)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function nowMs() {
    try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return new Date().getTime(); }
}
```
