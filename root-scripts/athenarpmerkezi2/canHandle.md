# athenarpmerkezi2.js — canHandle() (satır 500)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Personel kendi talebini isleyemez (c\u0131kar catismasi); yonetici istisnadir
function canHandle(st, name, t)
{
    if (!canDept(st, name, TYPES[t.ty].dept)) return false;

    if (isCreator(name, t) && !isAdminOf(st, name)) return false;

    return true;
}
```
