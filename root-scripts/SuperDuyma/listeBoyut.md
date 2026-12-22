# SuperDuyma.js — listeBoyut() (satır 150)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
function listeBoyut(l) {
    try { if (typeof l.size === "function") return l.size(); } catch (e) {}
    return l.length || 0;
}
```
