# codemanskilltree.js — iksirSil() (satır 601)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksirSil(p, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && p.hasPotion(pt)) p.removePotion(pt); } catch (e) {}
}
```
