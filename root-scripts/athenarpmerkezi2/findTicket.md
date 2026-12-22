# athenarpmerkezi2.js — findTicket() (satır 459)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function findTicket(all, id)
{
    for (var i = 0; i < all.length; i++)
    {
        if (all[i].id === id) return all[i];
    }

    return null;
}
```
