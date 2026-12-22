# athenarpmerkezi2.js — deptStaff() (satır 290)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function deptStaff(st, dept)
{
    var m = rolesMap(st);
    var out = [];

    for (var n in m)
    {
        if (m[n].indexOf(dept) >= 0 || m[n].indexOf("admin") >= 0) out.push(n);
    }

    for (var i = 0; i < CFG.owners.length; i++)
    {
        if (out.indexOf(lower(CFG.owners[i])) < 0) out.push(lower(CFG.owners[i]));
    }

    out.sort();

    return out;
}
```
