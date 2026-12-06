# test.js — tuvalAl() (satır 823)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function tuvalAl(p) {
    var raw = loadJSON("pc_paint_" + lk(pName(p)), null);
    if (!gridGecerli(raw)) return bosTuval();
    return raw;
}
```
