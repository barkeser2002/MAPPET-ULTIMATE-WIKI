# amasyalienerjiisini.js — isinCiz() (satır 689)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](isinCiz-2.md)

```javascript
// bir i\u015f\u0131n\u0131n o anki g\u00f6r\u00fcnt\u00fcs\u00fc
function isinCiz(c, p, w, b, yas, ayar, tt)
{
    var pos = p.getPosition();
    var o = orbKonum(pos, b.i % 4, 4, tt);
    var tx = b.x, ty = b.y, tz = b.z;

    if (b.e !== "" && ayar.track)
    {
        try
        {
            var en = c.getServer().getEntity(b.e);

            if (en !== null && en !== undefined)
            {
                var ep = en.getPosition();

                tx = ep.x; ty = ep.y + Number(en.getHeight()) * 0.5; tz = ep.z;
            }
        }
        catch (err) { }
    }

    var uzama = clamp((yas + 1) / AYAR.isinGecikmeTick, 0, 1);
    var sol = clamp(1 - (yas - AYAR.isinGecikmeTick - 4) / (AYAR.isinSureTick - AYAR.isinGecikmeTick - 4), 0, 1);
    var hx = o.x + (tx - o.x) * uzama, hy = o.y + (ty - o.y) * uzama, hz = o.z + (tz - o.z) * uzama;
    var dx = hx - o.x, dy = hy - o.y, dz = hz - o.z;
    var uzun = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var col = RENKLER[ayar.col].c;
    var adim = [0, 0.9, 0.6, 0.4][ayar.fx];
    var n = Math.max(2, Math.floor(uzun / adim));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;
        var x = o.x + dx * f, y = o.y + dy * f, z = o.z + dz * f;

        toz(w, x, y, z, [1, 1, 1]);                                   // beyaz \u00e7ekirdek

        if (Math.random() < sol)
        {
            toz(w, x + rnd(-0.07, 0.07), y + rnd(-0.07, 0.07), z + rnd(-0.07, 0.07), col);    // renkli hare

            if (ayar.fx >= 2 && i % 3 === 0) toz(w, x + rnd(-0.18, 0.18), y + rnd(-0.18, 0.18), z + rnd(-0.18, 0.18), col);
        }
```
