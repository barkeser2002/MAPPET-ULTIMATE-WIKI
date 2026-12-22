# athenarpmerkezi2.js — roleLabel() (satır 509)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleLabel(st, name, t)
{
    var dept = TYPES[t.ty].dept;

    if (hasRole(st, name, dept) && dept !== "admin") return ROLE_INFO[dept].name;

    return ROLE_INFO.admin.name;
}
```
