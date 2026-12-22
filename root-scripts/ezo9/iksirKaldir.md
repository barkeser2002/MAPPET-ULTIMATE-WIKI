# ezo9.js — iksirKaldir() (satır 73)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}
```
