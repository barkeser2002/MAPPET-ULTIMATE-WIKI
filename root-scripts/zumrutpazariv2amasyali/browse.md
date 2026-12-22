# zumrutpazariv2amasyali.js — browse() (satır 445)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function browse(all, v, now)
{
    var q = String(v.search).toLowerCase();
    var feat = [], rest = [];

    for (var i = 0; i < all.length; i++)
    {
        var l = all[i];

        if (v.cat !== "all" && (l.k || "o") !== v.cat) continue;

        if (q.length > 0 &&
            String(l.n).toLowerCase().indexOf(q) < 0 &&
            String(l.d).toLowerCase().indexOf(q) < 0 &&
            String(l.sn).toLowerCase().indexOf(q) < 0) continue;

        if (isFeatured(l, now)) feat.push(l);
        else rest.push(l);
    }

    var cmp = cmpFor(v.sort);

    feat.sort(cmp);
    rest.sort(cmp);

    return feat.concat(rest);
}
```
