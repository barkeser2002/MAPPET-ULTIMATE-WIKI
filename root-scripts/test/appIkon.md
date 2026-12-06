# test.js — appIkon() (satır 307)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function appIkon(app) {
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        if (UYGULAMALAR[i].id === app) return UYGULAMALAR[i].ikon;
    }
    return "pc";
}
```
