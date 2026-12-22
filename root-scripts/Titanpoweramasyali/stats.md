# Titanpoweramasyali.js — stats() (satır 374)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function stats(col, items)
{
    var r = col.row(4);

    r.getCurrent().h(28);

    for (var i = 0; i < items.length; i++)
    {
        var k = r.column(0);

        k.label(items[i][0]).h(12).color(0x90a4ae).background(C(0x66, 0x14202c)).labelAnchor(0.5, 0.5);
        k.label(String(items[i][1])).h(16).color(items[i][2]).background(C(0x66, 0x14202c)).labelAnchor(0.5, 0.5);
    }
}
```
