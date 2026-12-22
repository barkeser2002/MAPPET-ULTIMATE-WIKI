# zumrutpazariv2amasyali.js — giveCurrency() (satır 241)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function giveCurrency(p, amount)
{
    var left = amount;

    while (left > 0)
    {
        var k = Math.min(64, left);

        p.giveItem(mappet.createItem(CFG.currency, k), false, true);
        left -= k;
    }
}
```
