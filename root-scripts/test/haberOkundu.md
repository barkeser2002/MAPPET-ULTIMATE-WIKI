# test.js — haberOkundu() (satır 969)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberOkundu(p, id) {
    var a = okunanHaberler(p);
    for (var i = 0; i < a.length; i++) if (a[i] === id) return;
    a.push(id);
    while (a.length > 200) a.shift();
    saveJSON("pc_news_okunan_" + lk(pName(p)), a);
}
```
