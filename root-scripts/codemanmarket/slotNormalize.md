# codemanmarket.js — slotNormalize() (satır 70)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function slotNormalize(s, i) {
    var b = bosSlot(i);
    if (!s || typeof s !== "object") return b;
    b.dolu = !!s.dolu;
    b.fiyat = Math.min(999999, Math.max(1, Math.floor(sayi(s.fiyat, 10))));
    b.stok = Math.min(999999, Math.max(0, Math.floor(sayi(s.stok, b.dolu ? MARKET_CFG.varsayilanStok : 0))));
    b.id = s.id ? String(s.id) : "";
    b.ad = s.ad ? String(s.ad) : (b.dolu ? b.id : "Bos Slot");
    b.adet = Math.max(1, Math.floor(sayi(s.adet, 1)));
    b.meta = Math.max(0, Math.floor(sayi(s.meta, 0)));
    b.nbt = s.nbt ? String(s.nbt) : "";
    b.snbt = s.snbt ? String(s.snbt) : "";
    if (!b.id) return bosSlot(i);
    return b;
}
```
