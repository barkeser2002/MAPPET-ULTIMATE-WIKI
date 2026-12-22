# evren.js — relPill() (satır 1380)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- katman 4: sağ panel
function relPill(pen, xRight, y, rel)
{
    if (rel === "self") return pen.pill(xRight, y, "SEN\u0130N", TH.green, 1);
    if (rel === "ally") return pen.pill(xRight, y, "M\u00dcTTEF\u0130K", TH.cyan, 1);
    if (rel === "war") return pen.pill(xRight, y, "SAVA\u015eTA", TH.red, 1);

    return pen.pill(xRight, y, "TARAFSIZ", TH.dim, 1);
}
```
