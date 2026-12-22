# athenaarena2.js — drawOwl() (satır 346)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawOwl(g, x, y, s)
{
    R(g, x - 3, y - 3, 16 * s + 6, 16 * s + 6, C(0x30, 0xe8c35a));
    border(g, x - 3, y - 3, 16 * s + 6, 16 * s + 6, 1, C(0x90, 0xe8c35a));

    for (var r = 0; r < 16; r++)
    {
        var c = 0;

        while (c < 16)
        {
            var ch = OWL[r].charAt(c);

            if (ch === ".") { c++; continue; }

            var e = c + 1;

            while (e < 16 && OWL[r].charAt(e) === ch) e++;

            R(g, x + c * s, y + r * s, (e - c) * s, s, C(0xff, OWLC[ch]));
            c = e;
        }
    }
}
```
