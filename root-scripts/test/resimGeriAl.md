# test.js — resimGeriAl() (satır 1990)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimGeriAl(p) {
    var u = undoAl(p);
    if (!u.length) return false;
    var cur = tuvalAl(p);
    var prev = u.pop();
    undoYaz(p, u);
    var r = redoAl(p);
    r.push(cur);
    redoYaz(p, r);
    tuvalYaz(p, prev);
    return true;
}
```
