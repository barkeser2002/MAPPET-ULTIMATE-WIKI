# athenaarena2.js — list() (satır 213)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function list(cat, favs)
{
    var out = [];

    for (var i = 0; i < ITEMS.length; i++)
    {
        if (cat === 0 || (cat === 3 ? favs[i] : ITEMS[i].cat === cat)) out.push(i);
    }

    return out;
}
```
