# zumrutpazariv2amasyali.js — doSell() (satır 1410)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doSell.md)

```javascript
    var id = nextId(st);
    var listing = {
        id: id,
        sid: me,
        sn: String(p.getName()),
        p: price,
        q: qty,
        n: displayName(copy),
        d: itemId,
        i: String(copy.serialize().stringify()),
        t: now,
        k: categoryOf(itemId),
        e: isEnchanted(copy) ? 1 : 0,
        x: CFG.ttlDays > 0 ? now + CFG.ttlDays * DAY : 0,
        f: 0
    };

    // once ilani kaydet, sonra esyayi envanterden al
    setJSON(st, "market.l." + id, listing);

    if (qty >= total)
    {
        inv.removeStack(v.slot);
    }
    else
    {
        var rest = s.copy();

        rest.setCount(total - qty);
        inv.setStack(v.slot, rest);
    }

    // envanterden gercekten alindigini dogrula (item kopyalamayi onler)
    var after = inv.getStack(v.slot);
    var okay = (qty >= total) ? after.isEmpty() : (!after.isEmpty() && after.getCount() === total - qty);

    if (!okay)
    {
        st.reset("market.l." + id);

        return res(false, "E\u015fya envanterinden al\u0131namad\u0131, ilan iptal edildi.");
    }

    v.slot = -1;
    v.sig = "";
    v.qty = 1;
    v.tab = "mine";

    return res(true, "\u0130lan olu\u015fturuldu: " + listing.n + (qty > 1 ? " x" + qty : "") + "  \u2022  " + price + " " + Z);
}
```
