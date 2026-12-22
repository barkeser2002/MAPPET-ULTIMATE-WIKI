# amasyalienerjiisini.js — isaretGorseli() (satır 650)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function isaretGorseli(c, w, mk, ayar, tt, st)
{
    var col = RENKLER[ayar.col].c;

    for (var i = 0; i < mk.length; i++)
    {
        var m = mk[i];
        var x = m.x, y = m.y, z = m.z;

        if (m.e !== "" && ayar.track)
        {
            try
            {
                var en = c.getServer().getEntity(m.e);

                if (en !== null && en !== undefined)
                {
                    var ep = en.getPosition();

                    x = ep.x; y = ep.y + Number(en.getHeight()) * 0.5; z = ep.z;
                }
            }
            catch (err) { }
        }

        // d\u00f6nen hedef halkas\u0131
        for (var k = 0; k < 8; k++)
        {
            var a = tt * 0.25 + k * Math.PI / 4;

            toz(w, x + Math.cos(a) * 0.7, y, z + Math.sin(a) * 0.7, col);
        }

        toz(w, x, y + 0.9, z, [1, 1, 1]);
        toz(w, x, y - 0.9, z, [1, 1, 1]);
    }
}
```
