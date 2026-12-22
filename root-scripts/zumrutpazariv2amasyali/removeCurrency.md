# zumrutpazariv2amasyali.js — removeCurrency() (satır 209)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function removeCurrency(p, amount)
{
    var inv = p.getInventory();
    var left = amount;

    for (var i = 0; i < inv.size() && left > 0; i++)
    {
        var s = inv.getStack(i);

        if (!isCurrency(s)) continue;

        var take = Math.min(s.getCount(), left);
        var rest = s.getCount() - take;

        if (rest <= 0)
        {
            inv.removeStack(i);
        }
        else
        {
            var copy = s.copy();

            copy.setCount(rest);
            inv.setStack(i, copy);
        }

        left -= take;
    }

    return left === 0;
}
```
