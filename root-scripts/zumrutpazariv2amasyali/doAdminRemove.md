# zumrutpazariv2amasyali.js — doAdminRemove() (satır 1395)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doAdminRemove(c, p, id)
{
    if (!isAdmin(p)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = c.getServer().getStates();
    var l = getListing(st, id);

    if (!l) return res(false, "Bu ilan zaten mevcut de\u011fil.");

    st.reset("market.l." + id);
    returnItem(c, l.sid, l.sn, l.i, "Y\u00f6netici ilan\u0131n\u0131 kald\u0131rd\u0131, e\u015fya iade edildi: " + l.n);

    return res(true, "\u0130lan kald\u0131r\u0131ld\u0131 ve sat\u0131c\u0131ya iade edildi.");
}
```
