# mask.js — act_pick() (satır 1141)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_pick(X, a)
{
    if (!X.forger) return res(false, "Bu b\u00f6l\u00fcm yaln\u0131zca yetkililer i\u00e7indir.");

    var inv = X.p.getInventory();
    var slot = X.data.has("pick.slot") ? X.data.getInt("pick.slot") : -1;

    if (slot < 0 || slot >= inv.size()) return res(false, "Envanterindeki bir e\u015fyay\u0131 se\u00e7melisin.");

    var s = inv.getStack(slot);

    if (s.isEmpty()) return res(false, "Bu slot bo\u015f.");

    // istemciden gelen NBT'ye guvenme, esyayi sunucudaki envanterden oku
    X.v.slot = slot;
    X.v.sig = sig(s);
}
```
