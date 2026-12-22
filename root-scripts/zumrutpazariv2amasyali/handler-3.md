# zumrutpazariv2amasyali.js — handler() (satır 1108)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](handler-2.md) · [sonraki](handler-4.md)

```javascript
    else if (last === "fno") v.fc = 0;
    else if (last.indexOf("fok.") === 0)
    {
        toast(v, p, doFeature(c, p, parseInt(last.substring(4), 10)));
        v.fc = 0;
    }
    else if (last === "pick")
    {
        var slot = data.has("pick.slot") ? data.getInt("pick.slot") : -1;
        var inv = p.getInventory();

        if (slot < 0 || slot >= CFG.inventorySlots)
        {
            toast(v, p, res(false, "Sadece ana envanterindeki e\u015fyalar\u0131 se\u00e7ebilirsin."));
        }
        else
        {
            // istemciden gelen NBT'ye guvenme, esyayi sunucudaki envanterden oku
            var s = inv.getStack(slot);

            if (s.isEmpty())
            {
                toast(v, p, res(false, "Bu slot bo\u015f."));
            }
            else
            {
                v.slot = slot;
                v.sig = sig(s);
                v.qty = s.getCount();
            }
        }
    }
    else if (last === "qty" || last === "price")
    {
        if (last === "qty") v.qty = Math.max(1, data.getInt("qty"));
        else v.price = Math.max(1, Math.min(data.getInt("price"), CFG.maxPrice));

        var net = ctx.get("net");
        var unit = ctx.get("unit");

        if (net) net.label(netText(v.price));
        if (unit) unit.label(unitText(v.price, v.qty));

        redraw = false;
    }
    else if (last === "q_market")
    {
        var sg = suggestPrice(c, p, v, false);

        if (sg > 0) v.price = sg;
        else toast(v, p, res(false, "Piyasada benzer ilan yok."));
    }
    else if (last === "q_under")
    {
        var su = suggestPrice(c, p, v, true);
```
