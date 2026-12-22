# mask.js — sealedInInventory() (satır 950)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function sealedInInventory(p)
{
    var inv = p.getInventory();
    var out = [];

    for (var i = 0; i < inv.size(); i++)
    {
        var s = inv.getStack(i);

        if (isMask(s)) out.push({slot: i, s: s});
    }

    return out;
}
```
