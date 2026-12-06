# test.js — stNum() (satır 401)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function stNum(p, k, def) {
    try {
        var v = Number(p.getStates().getNumber(k));
        return isNaN(v) ? def : v;
    } catch (e) { return def; }
}
```
