# zumrutpazariv2amasyali.js — doSell() (satır 1410)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doSell-2.md)

```javascript
function doSell(c, p, v)
{
    var st = c.getServer().getStates();

    if (CFG.blockCreative && p.getGameMode() == 1) return res(false, "Yarat\u0131c\u0131 modda sat\u0131\u015f yapamazs\u0131n.");

    var inv = p.getInventory();

    if (v.slot < 0 || v.slot >= CFG.inventorySlots) return res(false, "\u00d6nce envanterinden bir e\u015fya se\u00e7melisin.");

    var s = inv.getStack(v.slot);

    if (s.isEmpty() || sig(s) !== v.sig)
    {
        v.slot = -1;
        v.sig = "";

        return res(false, "Se\u00e7ilen e\u015fya de\u011fi\u015fti, l\u00fctfen tekrar se\u00e7.");
    }

    var itemId = String(s.getItem().getId());

    if (CFG.banned.indexOf(itemId) >= 0) return res(false, "Bu e\u015fya markette sat\u0131lamaz.");

    var now = new Date().getTime();
    var me = String(p.getUniqueId());
    var all = liveListings(st, now);
    var mine = 0;

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].sid) === me) mine++;
    }

    if (mine >= CFG.maxListings) return res(false, "En fazla " + CFG.maxListings + " aktif ilan\u0131n olabilir.");

    var total = s.getCount();
    var qty = Math.max(1, Math.min(Math.floor(v.qty), total));
    var price = Math.max(1, Math.min(Math.floor(v.price), CFG.maxPrice));
    var copy = s.copy();

    copy.setCount(qty);
```
