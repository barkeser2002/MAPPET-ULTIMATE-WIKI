# test.js — resimIleriAl() (satır 2003)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimIleriAl(p) {
    var r = redoAl(p);
    if (!r.length) return false;
    var cur = tuvalAl(p);
    var next = r.pop();
    redoYaz(p, r);
    var u = undoAl(p);
    u.push(cur);
    undoYaz(p, u);
    tuvalYaz(p, next);
    return true;
}
```
