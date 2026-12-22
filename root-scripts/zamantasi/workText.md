# zamantasi.js — workText() (satır 1586)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function workText(owner)
{
    var n = 0, back = 0, k;

    for (k = 0; k < applyB.length; k++) if (applyB[k].owner === owner) n += applyB[k].items.length - applyB[k].idx;
    for (k = 0; k < revertB.length; k++) if (revertB[k].owner === owner) back += revertB[k].items.length - revertB[k].idx;

    if (n > 0) return "Blok " + n;
    if (back > 0) return "Geri " + back;

    return "";
}
```
