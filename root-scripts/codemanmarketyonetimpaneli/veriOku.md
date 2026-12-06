# codemanmarketyonetimpaneli.js — veriOku() (satır 114)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriOku(c) {
    var out = [];
    for (var i = 0; i < PANEL_CFG.slotSayisi; i++) out.push(bosSlot(i));
    var ham = "";
    try { var st = c.getServer().getStates(); if (st.has(PANEL_CFG.kayitAnahtari)) ham = String(st.getString(PANEL_CFG.kayitAnahtari)); } catch (e) {}
    if (ham) {
        try {
            var obj = JSON.parse(ham);
            if (obj && obj.slotlar) for (var j = 0; j < PANEL_CFG.slotSayisi; j++) out[j] = slotNormalize(obj.slotlar[j], j);
        } catch (eP) {}
    }
    return { marketAdi: PANEL_CFG.marketAdi, paraBirimi: "minecraft:emerald", slotlar: out };
}
```
