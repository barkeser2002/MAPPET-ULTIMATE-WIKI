# athenarpmerkezi2.js — deptSummary() (satır 916)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Departman ozeti: { ty, open, mine, wait, active, overdue }
function deptSummary(all, st, name)
{
    var types = handledTypes(st, name);
    var out = [];

    for (var i = 0; i < types.length; i++)
    {
        var s = { ty: types[i], open: 0, mine: 0, wait: 0, active: 0, overdue: 0 };

        for (var j = 0; j < all.length; j++)
        {
            var t = all[j];

            if (t.ty !== types[i] || !activeSt(t.st)) continue;

            s.active++;

            if (t.st === "open") s.open++;
            if (t.st === "wait") s.wait++;
            if (lower(t.as) === lower(name)) s.mine++;
            if (isOverdue(t)) s.overdue++;
        }

        out.push(s);
    }

    return out;
}
```
