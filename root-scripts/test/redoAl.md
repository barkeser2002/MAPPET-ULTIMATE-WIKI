# test.js — redoAl() (satır 881)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function redoAl(p) {
    var a = loadJSON("pc_paint_redo_" + lk(pName(p)), null);
    return (a && a.length) ? a : [];
}
```
