# evren.js — claimProvince() (satır 663)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function claimProvince(c, f, idx)
{
    var map = mapState(c);
    var chk = canClaim(c, f, idx, map);

    if (!chk.ok) return chk;

    var first = provCount(f, map) === 0;

    if (!first)
    {
        f.gp -= CFG.CLAIM_COST;
        f.cl = now(); // başkent kurmak bekleme süresi başlatmaz
    }

    map[idx] = { o: f.id, tr: first ? 20 : 0, fo: 0, cp: first ? 1 : 0 };
    mapPut(c, map);
    facPut(c, f);
    hist(c, "topla", f.n + ", " + MD().tiles[idx].n + (first ? " b\u00f6lgesini ba\u015fkent yapt\u0131." : " b\u00f6lgesini ele ge\u00e7irdi."));

    return res(true, MD().tiles[idx].n + (first ? " ba\u015fkent oldu!" : " bayra\u011f\u0131n\u0131 ta\u015f\u0131yor!"));
}
```
