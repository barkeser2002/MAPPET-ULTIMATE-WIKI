# athenarpmerkezi2.js — handledTypes() (satır 903)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yonetilebilir turler (kuyruk filtreleri icin)
function handledTypes(st, name)
{
    var out = [];

    for (var i = 0; i < TYPE_KEYS.length; i++)
    {
        if (canDept(st, name, TYPES[TYPE_KEYS[i]].dept)) out.push(TYPE_KEYS[i]);
    }

    return out;
}
```
