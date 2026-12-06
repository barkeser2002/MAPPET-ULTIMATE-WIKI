# test.js — okunanHaberler() (satır 958)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function okunanHaberler(p) {
    var a = loadJSON("pc_news_okunan_" + lk(pName(p)), null);
    return (a && a.length) ? a : [];
}
```
