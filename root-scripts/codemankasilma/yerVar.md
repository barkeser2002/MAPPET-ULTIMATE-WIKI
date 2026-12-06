# codemankasilma.js — yerVar() (satır 252)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sadece ana envanter (0-35) kontrol edilir: bilgi mesaji icin.
function yerVar(p, it) {
    try {
        var inv = p.getInventory(), lazim = it.getCount(), max = it.getMaxCount(), id = String(it.getItem().getId()), meta = it.getMeta();
        for (var i = 0; i < 36 && lazim > 0; i++) {
            var s = inv.getStack(i);
            if (!s || s.isEmpty()) lazim -= max;
            else if (String(s.getItem().getId()) === id && s.getMeta() === meta && !s.hasData()) lazim -= (max - s.getCount());
        }
        return lazim <= 0;
    } catch (e) { return true; }
}
```
