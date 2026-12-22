# amasyalikoordinat.js — visiblePlayers() (satır 134)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sorgulanabilir oyuncular (alfabetik, filtreli)
function visiblePlayers(c, me, filter) {
    var all = c.getServer().getAllPlayers();
    var out = [];
    var f = String(filter).toLowerCase();

    for (var i = 0; i < all.size(); i++) {
        var o = all.get(i);

        if (o === null || o === undefined) {
            continue;
        }

        var n = String(o.getName());

        if (isExempt(n)) {
            continue;
        }
        if (!CFG.SHOW_SELF && n === String(me.getName())) {
            continue;
        }
        if (f !== "" && n.toLowerCase().indexOf(f) < 0) {
            continue;
        }
        out.push(o);
    }

    out.sort(function (a, b) {
        var x = String(a.getName()).toLowerCase();
        var y = String(b.getName()).toLowerCase();
        return x < y ? -1 : (x > y ? 1 : 0);
    });

    return out;
}
```
