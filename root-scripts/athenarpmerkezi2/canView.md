# athenarpmerkezi2.js — canView() (satır 494)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function canView(st, name, t)
{
    return isCreator(name, t) || canDept(st, name, TYPES[t.ty].dept);
}
```
