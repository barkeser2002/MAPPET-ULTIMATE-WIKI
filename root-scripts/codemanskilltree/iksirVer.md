# codemanskilltree.js — iksirVer() (satır 604)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksirVer(p, ad, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt) p.applyPotion(pt, CFG.efektSuresi, seviye - 1, false); } catch (e) {}
}
```
