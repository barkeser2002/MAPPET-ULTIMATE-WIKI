# TelekinesiLal.js — unlockHard() (satır 673)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function unlockHard(e) {
    try { e.unlockPosition(); } catch (err) {}
    try { e.setMotion(0, 0, 0); } catch (err2) {}
}
```
