# codemandeath.js — korluk() (satır 91)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function korluk() {
    if (!KORLUK) { try { KORLUK = mappet.getPotion("blindness"); } catch (e) {} }
    return KORLUK;
}
```
