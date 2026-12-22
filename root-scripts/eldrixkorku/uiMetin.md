# eldrixkorku.js — uiMetin() (satır 106)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// UI yazılarında "[" biçim kodu sayıldığı için güvenli hale getirir
function uiMetin(s) { return String(s).replace(/\[/g, "(").replace(/\]/g, ")"); }
```
