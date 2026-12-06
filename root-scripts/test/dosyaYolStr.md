# test.js — dosyaYolStr() (satır 570)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaYolStr(p, id) {
    var yol = dosyaYol(p, id);
    var s = "Ana Dizin";
    for (var i = 0; i < yol.length; i++) s += " / " + yol[i].ad;
    return s;
}
```
