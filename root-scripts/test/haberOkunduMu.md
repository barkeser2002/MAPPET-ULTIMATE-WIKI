# test.js — haberOkunduMu() (satır 963)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberOkunduMu(p, id) {
    var a = okunanHaberler(p);
    for (var i = 0; i < a.length; i++) if (a[i] === id) return true;
    return false;
}
```
