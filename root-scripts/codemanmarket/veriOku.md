# codemanmarket.js — veriOku() (satır 86)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriOku(c) {
    var out = [];
    for (var i = 0; i < MARKET_CFG.slotSayisi; i++) out.push(bosSlot(i));
    var ham = "";
    try { var st = c.getServer().getStates(); if (st.has(MARKET_CFG.kayitAnahtari)) ham = String(st.getString(MARKET_CFG.kayitAnahtari)); } catch (e) {}
    if (!ham) return { marketAdi: MARKET_CFG.marketAdi, paraBirimi: MARKET_CFG.zumrutId, slotlar: out };
    try {
        var obj = JSON.parse(ham);
        if (obj && obj.slotlar) for (var j = 0; j < MARKET_CFG.slotSayisi; j++) out[j] = slotNormalize(obj.slotlar[j], j);
    } catch (eP) {}
    return { marketAdi: MARKET_CFG.marketAdi, paraBirimi: MARKET_CFG.zumrutId, slotlar: out };
}
```
