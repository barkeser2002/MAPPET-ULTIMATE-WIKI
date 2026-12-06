# test.js — appGecerli() (satır 291)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function appGecerli(app) {
    if (app === "desktop") return true;
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        if (UYGULAMALAR[i].id === app) return true;
    }
    return false;
}
```
