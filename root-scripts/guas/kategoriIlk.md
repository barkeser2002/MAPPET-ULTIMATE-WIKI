# guas.js — kategoriIlk() (satır 68)

[← guas.js](index.md) · [← Master](../../wiki.md)

```javascript
function kategoriIlk(kat) {
    for (var i = 0; i < GUCLER.length; i++) {
        if (GUCLER[i].kat === kat) return i;
    }
    return 0;
}
```
