# guas.js — kategoriAdet() (satır 75)

[← guas.js](index.md) · [← Master](../../wiki.md)

```javascript
function kategoriAdet(kat) {
    var adet = 0;
    for (var i = 0; i < GUCLER.length; i++) {
        if (GUCLER[i].kat === kat) adet++;
    }
    return adet;
}
```
