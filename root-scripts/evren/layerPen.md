# evren.js — layerPen() (satır 1636)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- canlı güncelleme: seçili katmanları ctx üzerinden yeniden çiz
function layerPen(ctx, id)
{
    var g = ctx.get(id);

    if (!g) return null;

    g.removeAll();

    return new Pen(g);
}
```
