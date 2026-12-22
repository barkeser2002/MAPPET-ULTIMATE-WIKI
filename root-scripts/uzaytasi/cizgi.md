# uzaytasi.js — cizgi() (satır 1609)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  Çizim yardımcıları: çizgi, enerji çubuğu, dönen Tesseract
// ---------------------------------------------------------------------
function cizgi(g, x1, y1, x2, y2, rgb, a)
{
    var dx = x2 - x1, dy = y2 - y1;
    var n = Math.max(Math.abs(dx), Math.abs(dy));
    var adim = Math.max(1, Math.ceil(n / 2));

    for (var i = 0; i <= adim; i++)
    {
        var f = i / adim;

        g.rect(Math.round(x1 + dx * f), Math.round(y1 + dy * f), 1, 1, argb(rgb, a));
    }
}
```
