# zumrutpazariv2amasyali.js — countCurrency() (satır 194)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function countCurrency(p)
{
    var inv = p.getInventory();
    var total = 0;

    for (var i = 0; i < inv.size(); i++)
    {
        var s = inv.getStack(i);

        if (isCurrency(s)) total += s.getCount();
    }

    return total;
}
```
