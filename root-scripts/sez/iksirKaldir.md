# sez.js — iksirKaldir() (satır 118)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}
```
