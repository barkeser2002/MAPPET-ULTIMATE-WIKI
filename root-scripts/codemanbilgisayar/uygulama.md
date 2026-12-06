# codemanbilgisayar.js — uygulama() (satır 309)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function uygulama(id) {
    for (var i = 0; i < UYGULAMALAR.length; i++) if (UYGULAMALAR[i].id === id) return UYGULAMALAR[i];
    return null;
}
```
