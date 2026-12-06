# codemanbilgisayar.js — avatarRenk() (satır 1749)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function avatarRenk(ad) {
    var r = [0xff3d7eea, 0xffe5484d, 0xff22a06b, 0xff8b5cf6, 0xffe8772e, 0xff0ea5c6, 0xffd6409f];
    var h = 0; ad = lk(ad);
    for (var i = 0; i < ad.length; i++) h = (h * 31 + ad.charCodeAt(i)) | 0;
    return r[Math.abs(h) % r.length];
}
```
