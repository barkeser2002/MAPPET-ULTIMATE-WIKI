# zumrutpazariv2amasyali.js — doBuy() (satır 1299)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doBuy-2.md)

```javascript
// ---------------------------------------------------------------- islemler
function doBuy(c, p, id)
{
    var st = c.getServer().getStates();
    var l = getListing(st, id);
    var now = new Date().getTime();

    if (!l || isExpired(l, now)) return res(false, "Bu ilan art\u0131k mevcut de\u011fil.");

    var uid = String(p.getUniqueId());

    if (String(l.sid) === uid)
    {
        return res(false, "Kendi ilan\u0131n\u0131 sat\u0131n alamazs\u0131n. \u0130lanlar\u0131m sekmesinden iptal edebilirsin.");
    }

    var have = countCurrency(p);

    if (have < l.p) return res(false, "Yetersiz " + Z + "! Gereken: " + l.p + ", sende: " + have);

    var item = mappet.createItemNBT(l.i);

    if (item.isEmpty()) return res(false, "Bu \u00fcr\u00fcn ge\u00e7ersiz, i\u015flem iptal edildi.");

    // ilani ONCE sil: ayni anda iki kisi alamasin
    st.reset("market.l." + id);

    if (!removeCurrency(p, l.p))
    {
        setJSON(st, "market.l." + id, l);

        return res(false, "\u00d6deme al\u0131namad\u0131, i\u015flem iptal edildi.");
    }

    p.giveItem(item, true, true);

    var net = netOf(l.p);
    var seller = payout(c, l.sid, l.sn, net);
    var label = l.n + (l.q > 1 ? " x" + l.q : "");

    // gecmis ve istatistikler (d: esya id'si, gecmis sekmesinde ikon icin)
    addHistory(st, uid, {y: "b", n: l.n, q: l.q, p: l.p, w: l.sn, t: now, d: l.d});
    addHistory(st, String(l.sid), {y: "s", n: l.n, q: l.q, p: net, w: String(p.getName()), t: now, d: l.d});
    bumpStats(st, uid, 0, l.p, 0, 1);
    bumpStats(st, String(l.sid), net, 0, 1, 0);
```
