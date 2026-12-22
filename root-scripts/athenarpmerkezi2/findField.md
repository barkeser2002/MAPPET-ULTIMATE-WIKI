# athenarpmerkezi2.js — findField() (satır 1830)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- olay yoneticisi
function findField(type, k)
{
    var fs = TYPES[type].fields;

    for (var i = 0; i < fs.length; i++)
    {
        if (fs[i].k === k) return fs[i];
    }

    return null;
}
```
