# TelekinesiLal.js — safeWorldTime() (satır 695)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function safeWorldTime(w) {
    try { return Number(w.getTotalTime()); } catch (e) { return Date.now() / 50; }
}
```
