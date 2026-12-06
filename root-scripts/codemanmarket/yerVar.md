# codemanmarket.js — yerVar() (satır 157)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function yerVar(p, it) {
    try {
        var inv = p.getInventory(), lazim = it.getCount(), max = it.getMaxCount(), id = idOf(it), meta = it.getMeta();
        for (var i = 0; i < 36 && lazim > 0; i++) {
            var s = inv.getStack(i);
            if (!s || s.isEmpty()) lazim -= max;
            else if (idOf(s) === id && s.getMeta() === meta && !s.hasData() && !it.hasData()) lazim -= Math.max(0, max - s.getCount());
        }
        return lazim <= 0;
    } catch (e) { return false; }
}
```
