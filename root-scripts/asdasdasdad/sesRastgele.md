# asdasdasdad.js — sesRastgele() (satır 223)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesRastgele(c, h, ad, vol, pit, mesafe) {
    var a = Math.random() * Math.PI * 2;
    ses(c, h, ad, vol, pit, Math.cos(a) * mesafe, Math.sin(a) * mesafe);
}
```
