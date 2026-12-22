# sez.js — mesajGonder() (satır 110)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesajGonder(p, m) {
    if (!p) return;
    try { p.send(m); return; } catch (e1) {}
    try { p.sendMessage(m); } catch (e2) {}
}
```
