# test.js — undoAl() (satır 872)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function undoAl(p) {
    var a = loadJSON("pc_paint_undo_" + lk(pName(p)), null);
    return (a && a.length) ? a : [];
}
```
