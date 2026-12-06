# test.js — dosyaYol() (satır 555)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaYol(p, id) {
    var arr = dosyalarAl(p);
    var yol = [];
    var cur = id;
    var guard = 0;
    while (cur && guard < 30) {
        var f = dosyaBulIn(arr, cur);
        if (!f) break;
        yol.unshift(f);
        cur = f.parent;
        guard++;
    }
    return yol;
}
```
