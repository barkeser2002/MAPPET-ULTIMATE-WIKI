# dovus.js — runCmd() (satır 60)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function runCmd(c, k) {
    if (!k) return;
    try { if (c && typeof c.executeCommand === "function") { c.executeCommand(k); return; } } catch (e1) {}
    try { if (c && typeof c.getServer === "function") { var s = c.getServer(); if (s && typeof s.executeCommand === "function") s.executeCommand(k); } } catch (e2) {}
}
```
