# zumrutpazariv2amasyali.js — doCancel() (satır 1353)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doCancel(c, p, id)
{
    var st = c.getServer().getStates();
    var l = getListing(st, id);

    if (!l) return res(false, "Bu ilan zaten mevcut de\u011fil.");

    if (String(l.sid) !== String(p.getUniqueId())) return res(false, "Bu ilan sana ait de\u011fil.");

    var item = mappet.createItemNBT(l.i);

    st.reset("market.l." + id);

    if (!item.isEmpty()) p.giveItem(item, true, true);

    return res(true, "\u0130lan iptal edildi, e\u015fya envanterine d\u00f6nd\u00fc.");
}
```
