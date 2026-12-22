# SuperDuyma.js — ayniVarlik() (satır 144)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayniVarlik(a, b) {
    try { if (a.isSame(b)) return true; } catch (e1) {}
    try { if (a.getUniqueId() === b.getUniqueId()) return true; } catch (e2) {}
    return false;
}
```
