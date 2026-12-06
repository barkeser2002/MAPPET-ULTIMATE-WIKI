# codemanmarket.js — zumrutSay() (satır 127)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function zumrutSay(p) {
    var t = 0;
    try {
        var inv = p.getInventory(), n = inv.size();
        for (var k = 0; k < PARA_SLOTLARI.length; k++) {
            var i = PARA_SLOTLARI[k];
            if (i >= n) continue;
            var s = inv.getStack(i);
            if (idOf(s) === MARKET_CFG.zumrutId) t += s.getCount();
        }
    } catch (e) {}
    return t;
}
```
