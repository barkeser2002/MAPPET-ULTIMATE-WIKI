# athenaarena2.js — drawArt() (satır 475)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// disp x disp alana cizer. fine=true: 88x88 ayrintili veri, false: 48x48 kart verisi
function drawArt(g, item, v, x, y, disp, fine)
{
    var url = artUrl(item, v);

    if (url.length > 0)
    {
        g.image(url, x, y, disp, disp, 288, 288);

        return;
    }

    drawArtBg(g, x, y, disp, item.col);

    var d = artData(viewOf(item, v).k, fine), N = fine ? 88 : 48, f = disp / N;

    for (var i = 0; i < d.rects.length; i++)
    {
        var r = d.rects[i];
        var x0 = Math.round(r[0] * f), x1 = Math.round((r[0] + r[2]) * f);
        var y0 = Math.round(r[1] * f), y1 = Math.round((r[1] + r[3]) * f);

        R(g, x + x0, y + y0, x1 - x0, y1 - y0, d.pal[r[4]]);
    }
}
```
