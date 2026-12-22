# evren.js — redrawMap() (satır 1647)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function redrawMap(c, p, ctx, nav, which)
{
    var map = mapState(c), facs = facMap(c), pen;
    var acts = provActions(c, p, nav);
    var w = which || { own: 1, sel: 1, pan: 1, strip: 1 };

    if (w.own && (pen = layerPen(ctx, "own"))) drawOwn(pen, map, facs);
    if (w.sel && (pen = layerPen(ctx, "sel"))) drawSel(pen, nav);

    if (w.pan && (pen = layerPen(ctx, "pan")))
    {
        drawPanel(pen, c, p, nav, facs, map);
        drawActions(pen, acts);
        drawChips(pen, c, p, nav, acts);
    }

    if (w.strip && (pen = layerPen(ctx, "strip"))) drawStrip(pen, c, p, nav);
}
```
