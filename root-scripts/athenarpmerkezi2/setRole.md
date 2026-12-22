# athenarpmerkezi2.js — setRole() (satır 336)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function setRole(st, name, role, on)
{
    var m = rolesMap(st);
    var k = lower(name);
    var list = m[k] || [];
    var idx = list.indexOf(role);

    if (on && idx < 0) list.push(role);
    if (!on && idx >= 0) list.splice(idx, 1);

    if (list.length === 0) delete m[k];
    else m[k] = list;

    writeJson(st, "athena.roles", m);
}
```
