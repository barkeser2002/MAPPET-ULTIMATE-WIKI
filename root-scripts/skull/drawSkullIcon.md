# skull.js — drawSkullIcon() (satır 615)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// 12 piksel kafatasi simgesi (16x16 bitmap, olcek s)
function drawSkullIcon(g, x, y, s, glowA)
{
    for (var r = 0; r < 16; r++)
    {
        var c = 0;

        while (c < 16)
        {
            var ch = SKULL[r].charAt(c);

            if (ch === ".") { c++; continue; }

            var e = c + 1;

            while (e < 16 && SKULL[r].charAt(e) === ch) e++;

            if (ch === "#") R(g, x + c * s, y + r * s, (e - c) * s, s, C(0xff, mix(BONE, 0x6a5a3a, r / 20)));
            else R(g, x + c * s, y + r * s, (e - c) * s, s, C(glowA === undefined ? 0xff : glowA, 0xff2a1a));

            c = e;
        }
    }
}
```
