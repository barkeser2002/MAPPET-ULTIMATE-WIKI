# zumrutpazariv2amasyali.js — sellTab() (satır 804)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sellTab-2.md)

```javascript
// ----- SATIS YAP
function sellTab(col, p, v, all)
{
    var inv = p.getInventory();
    var picked = null;

    if (v.slot >= 0 && v.slot < CFG.inventorySlots)
    {
        var s = inv.getStack(v.slot);

        if (!s.isEmpty() && sig(s) === v.sig) picked = s;
    }

    if (picked === null)
    {
        v.slot = -1;
        v.sig = "";
    }

    var count = picked ? picked.getCount() : 1;

    v.qty = Math.max(1, Math.min(v.qty, count));
    v.price = Math.max(1, Math.min(v.price, CFG.maxPrice));

    var mine = 0;
    var me = String(p.getUniqueId());

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].sid) === me) mine++;
    }

    var wrap = col.row(16);

    wrap.getCurrent().h(178);

    // --- sol: esya secimi
    var left = wrap.column(4);

    left.getCurrent().w(150);
    left.label("1) E\u015fya se\u00e7").h(11).color(0x69f0ae);

    if (picked) left.item(picked).id("pick").wh(44, 44).tooltip("Ba\u015fka e\u015fya se\u00e7mek i\u00e7in t\u0131kla");
    else left.item().id("pick").wh(44, 44).tooltip("T\u0131kla ve envanterinden bir e\u015fya se\u00e7");

    var info;

    if (picked)
    {
        info = displayName(picked) + "\n" + picked.getCount() + " adet envanterinde\n" +
               CAT_NAME[categoryOf(picked.getItem().getId())] + (isEnchanted(picked) ? "  \u2022  \u2726 B\u00fcy\u00fcl\u00fc" : "");
    }
    else
    {
        info = "Kutuya t\u0131klay\u0131p envanterinden bir e\u015fya se\u00e7. Se\u00e7ti\u011fin e\u015fya ilana konunca envanterinden \u00e7\u0131kar.";
    }

    left.text(info).h(70).color(0xb0bec5, false);
```
