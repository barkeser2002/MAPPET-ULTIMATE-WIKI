# teknolojiamasyali.js — footer() (satır 1390)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function footer(ui, text)
{
    mkLabel(ui, text, "status", 12, 215, 236, 14, 0xa8f4ff);

    // ağ trafiği göstergesi (canlı)
    for (var i = 0; i < 4; i++)
    {
        var b = ui.label(" ").id("nb" + i);

        pos(b, 254, 217 + i * 3, 20 + i * 12, 2);
        b.background(i % 2 === 0 ? argb(220, 40, 220, 255) : argb(220, 255, 60, 200));
    }
}
```
