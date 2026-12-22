# zumrutpazariv2amasyali.js — suggestPrice() (satır 1280)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// under = false: ortalama birim fiyat x adet; true: en ucuz birim fiyatin %5 altinda. Benzer ilan yoksa 0.
function suggestPrice(c, p, v, under)
{
    if (v.slot < 0 || v.slot >= CFG.inventorySlots) return 0;

    var s = p.getInventory().getStack(v.slot);

    if (s.isEmpty()) return 0;

    var all = liveListings(c.getServer().getStates(), new Date().getTime());
    var sim = similar(all, String(s.getItem().getId()));

    if (sim.n === 0) return 0;

    var unit = under ? sim.min * 0.95 : sim.avg;

    return Math.max(1, Math.min(CFG.maxPrice, Math.floor(unit * Math.max(1, v.qty) + (under ? 0 : 0.5))));
}
```
