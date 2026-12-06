# dovus.js — iksirKaldir() (satır 93)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksirKaldir(e, ad) {
    try { var pt = mappet.getPotion(ad); if (pt && e.hasPotion(pt)) e.removePotion(pt); } catch (ex) {}
}
```
