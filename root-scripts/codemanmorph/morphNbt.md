# codemanmorph.js — morphNbt() (satır 399)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphNbt(m) {
    try { return String(m.toNBT()); } catch (e) {}
    try { return String(m); } catch (e2) {}
    return "";
}
```
