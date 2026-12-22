# zihingucu.js — drawEye() (satır 1461)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawEye(g, x, y, s, a)
{
    for (var r = 0; r < 9; r++)
    {
        var c = 0;

        while (c < 15)
        {
            var ch = EYE[r].charAt(c);

            if (ch === ".") { c++; continue; }

            var e = c + 1;

            while (e < 15 && EYE[r].charAt(e) === ch) e++;

            var col = ch === "#" ? C(0xff, mix(0x9a7bd8, 0x3a2a6a, r / 9)) : (ch === "o" ? C(0xff, 0xb36bff) : C(a === undefined ? 0xff : a, 0xf5e8ff));

            R(g, x + c * s, y + r * s, (e - c) * s, s, col);
            c = e;
        }
    }
}
```
