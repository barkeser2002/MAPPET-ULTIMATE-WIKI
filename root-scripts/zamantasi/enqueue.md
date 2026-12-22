# zamantasi.js — enqueue() (satır 356)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BLOK MOTORU (dalga gibi yayılır; geri dönüşlü veya kalıcı)
// ---------------------------------------------------------------------
function enqueue(owner, items, ttlSec, noRevert)
{
    if (items.length === 0) return 0;

    items.sort(function (a, b) { return a.d - b.d; });

    for (var i = 0; i < items.length; i++)
    {
        items[i].off = Math.round(items[i].d * 0.9);
        items[i].done = false;
    }

    var rb = null;

    if (!noRevert) rb = { owner: owner, items: items, idx: 0, base: gt + ttlSec * 20, imm: false };

    applyB.push({ owner: owner, items: items, idx: 0, start: gt, pair: rb });

    if (rb !== null) revertB.push(rb);

    return items.length;
}
```
