# zamantasi.js — restoreAllBlocks() (satır 485)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreAllBlocks(owner)
{
    var n = 0;

    for (var i = applyB.length - 1; i >= 0; i--) if (applyB[i].owner === owner) applyB.splice(i, 1);

    for (var j = 0; j < revertB.length; j++)
    {
        if (revertB[j].owner === owner)
        {
            revertB[j].imm = true;
            revertB[j].base = 0;
            n += revertB[j].items.length - revertB[j].idx;
        }
    }

    return n;
}
```
