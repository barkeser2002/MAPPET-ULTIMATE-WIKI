# athenarpmerkezi2.js — rolesOf() (satır 267)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function rolesOf(st, name)
{
    var r = (rolesMap(st)[lower(name)] || []).slice();

    if (isOwner(name) && r.indexOf("admin") < 0) r.push("admin");

    return r;
}
```
