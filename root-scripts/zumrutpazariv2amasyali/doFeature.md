# zumrutpazariv2amasyali.js — doFeature() (satır 1371)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doFeature(c, p, id)
{
    var st = c.getServer().getStates();
    var l = getListing(st, id);
    var now = new Date().getTime();

    if (!l) return res(false, "Bu ilan art\u0131k mevcut de\u011fil.");

    if (String(l.sid) !== String(p.getUniqueId())) return res(false, "Bu ilan sana ait de\u011fil.");

    if (isFeatured(l, now)) return res(false, "Bu ilan zaten vitrinde.");

    var have = countCurrency(p);

    if (have < CFG.featureCost) return res(false, "Yetersiz " + Z + "! Vitrin \u00fccreti: " + CFG.featureCost + ", sende: " + have);

    if (!removeCurrency(p, CFG.featureCost)) return res(false, "\u00d6deme al\u0131namad\u0131.");

    l.f = now + CFG.featureHours * HOUR;
    setJSON(st, "market.l." + id, l);

    return res(true, "\u0130lan\u0131n vitrine al\u0131nd\u0131: " + CFG.featureHours + " saat \u00f6ne \u00e7\u0131kacak.");
}
```
