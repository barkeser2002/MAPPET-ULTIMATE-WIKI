# denemeke.js — oyuncuCan() (satır 126)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// YARDIMCILAR
// ============================================================================
function oyuncuCan(oyuncu) {
    try { return oyuncu.getHealth(); } catch (e1) {}
    try { return oyuncu.getMinecraftEntity().func_110143_aS(); } catch (e2) {}
    return 20;
}
```
