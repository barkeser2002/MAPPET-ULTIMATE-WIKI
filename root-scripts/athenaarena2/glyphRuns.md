# athenaarena2.js — glyphRuns() (satır 284)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// cb(x, y, w, h, satirIndex 0..9, aksan mi)
function glyphRuns(str, x, y, sc, cb)
{
    var cx = x;

    for (var i = 0; i < str.length; i++)
    {
        var gl = glyph(str.charAt(i));

        if (gl)
        {
            var rows = [gl.top[0], gl.top[1], gl.body[0], gl.body[1], gl.body[2], gl.body[3], gl.body[4], gl.body[5], gl.body[6], gl.bot];

            for (var r = 0; r < 10; r++)
            {
                var c = 0;

                while (c < 5)
                {
                    if (rows[r].charAt(c) === "#")
                    {
                        var run = 1;

                        while (c + run < 5 && rows[r].charAt(c + run) === "#") run++;

                        cb(cx + c * sc, y + r * sc, run * sc, sc, r);
                        c += run;
                    }
                    else c++;
                }
            }
        }

        cx += 6 * sc;
    }
}
```
