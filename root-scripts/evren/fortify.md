# evren.js — fortify() (satır 702)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function fortify(c, f, idx)
{
    var map = mapState(c), e = map[idx];

    if (!e || e.o !== f.id) return res(false, "Bu b\u00f6lge senin de\u011fil.");
    if (e.fo >= 3) return res(false, "Tahkimat en \u00fcst seviyede.");

    var cost = CFG.FORT_COST[e.fo];

    if (f.gp < cost) return res(false, "Hazine yetersiz (" + cost + " GP).");

    f.gp -= cost;
    e.fo++;
    mapPut(c, map);
    facPut(c, f);

    return res(true, "Tahkimat seviye " + e.fo + " oldu.");
}
```
