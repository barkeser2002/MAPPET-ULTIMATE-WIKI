# ezo_kiskac.js — iksir() (satır 80)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksir(e, ad, sure, seviye) {
    try { var pt = mappet.getPotion(ad); if (pt) e.applyPotion(pt, sure, seviye, false); } catch (ex) {}
}
```
