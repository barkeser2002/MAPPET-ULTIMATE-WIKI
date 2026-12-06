# test.js — kategoriRenk() (satır 284)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function kategoriRenk(k) {
    for (var i = 0; i < KATEGORILER.length; i++) {
        if (KATEGORILER[i].id === k) return KATEGORILER[i].renk;
    }
    return 0xff94a3b8;
}
```
