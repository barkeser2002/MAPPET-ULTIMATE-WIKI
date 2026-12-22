# SuperDuyma.js — depoYaz() (satır 168)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hem oyuncunun kalici state'ine hem mappet'e yazar; okurken ikisine de bakar.
function depoYaz(p, key, val) {
    try { p.getStates().setNumber(key, val); } catch (e1) {}
    try { mappet.set(key + "_" + p.getName(), val); } catch (e2) {}
}
```
