# zihingucu.js — drawRadarDots() (satır 1384)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawRadarDots(g, dots, selu, ph)
{
    var pulse = Math.round(0x70 + 0x8f * (0.5 + 0.5 * Math.sin(ph * 0.6)));

    for (var i = 0; i < dots.length; i++)
    {
        var d = dots[i], x = RX + RC + d.x, y = RY + RC + d.y, col = dotColor(d.kind), big = (d.kind === "player" || d.kind === "bond");

        if (d.kind === "closed")
        {
            border(g, x - 2, y - 2, 5, 5, 1, C(0xff, col));
        }
        else
        {
            R(g, x - (big ? 2 : 1), y - (big ? 2 : 1), big ? 5 : 3, big ? 5 : 3, C(0xff, col));
            R(g, x - 3, y - 3, 7, 7, C(0x30, col));
        }

        if (d.uuid === selu) border(g, x - 5, y - 5, 11, 11, 1, C(pulse, 0xffffff));
    }
}
```
