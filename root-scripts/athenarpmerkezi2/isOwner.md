# athenarpmerkezi2.js — isOwner() (satır 253)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- roller ve yetkiler
function isOwner(name)
{
    var n = lower(name);

    for (var i = 0; i < CFG.owners.length; i++)
    {
        if (lower(CFG.owners[i]) === n) return true;
    }

    return false;
}
```
