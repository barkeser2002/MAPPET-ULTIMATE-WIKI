# codemanmarket.js — zumrutDus() (satır 141)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function zumrutDus(p, miktar) {
    if (zumrutSay(p) < miktar) return false;
    var kalan = miktar;
    var inv = p.getInventory(), n = inv.size();
    for (var k = 0; k < PARA_SLOTLARI.length && kalan > 0; k++) {
        var i = PARA_SLOTLARI[k];
        if (i >= n) continue;
        var s = inv.getStack(i);
        if (idOf(s) !== MARKET_CFG.zumrutId) continue;
        var adet = s.getCount();
        if (adet > kalan) { s.setCount(adet - kalan); inv.setStack(i, s); kalan = 0; }
        else { kalan -= adet; inv.removeStack(i); }
    }
    return kalan === 0;
}
```
