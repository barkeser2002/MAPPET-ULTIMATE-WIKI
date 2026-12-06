# codemanskilltree.js — hudParca() (satır 1565)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ARAYUZ
// =====================================================================
// ---------------------------------------------------------------------
//  HUD efektleri (changeHUDMorph ile sahnenin tek bir parcasi degisir)
// ---------------------------------------------------------------------
function hudParca(p, index, snbt) {
    if (!CFG.hudSahne || index < 0) return;
    try { p.changeHUDMorph(CFG.hudSahne, index, mappet.createCompound(snbt)); } catch (e) {}
}
```
