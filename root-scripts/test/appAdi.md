# test.js — appAdi() (satır 299)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function appAdi(app) {
    if (app === "desktop") return "Masaustu";
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        if (UYGULAMALAR[i].id === app) return UYGULAMALAR[i].ad;
    }
    return "EzoicOS";
}
```
