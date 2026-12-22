# evren.js — recruitTroops() (satır 686)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function recruitTroops(c, f, idx)
{
    var map = mapState(c), e = map[idx];

    if (!e || e.o !== f.id) return res(false, "Bu b\u00f6lge senin de\u011fil.");
    if (e.tr + CFG.RECRUIT_AMOUNT > CFG.MAX_TROOPS) return res(false, "B\u00f6lge asker kapasitesi dolu.");
    if (f.gp < CFG.RECRUIT_COST) return res(false, "Hazine yetersiz (" + CFG.RECRUIT_COST + " GP).");

    f.gp -= CFG.RECRUIT_COST;
    e.tr += CFG.RECRUIT_AMOUNT;
    mapPut(c, map);
    facPut(c, f);

    return res(true, "+" + CFG.RECRUIT_AMOUNT + " asker toplad\u0131n.");
}
```
