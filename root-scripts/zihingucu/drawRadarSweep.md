# zihingucu.js — drawRadarSweep() (satır 1406)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawRadarSweep(g, ph)
{
    for (var t = 0; t < 4; t++)
    {
        var a = ph * 0.16 - t * 0.1;

        for (var r = 6; r <= RR - 2; r += 3)
        {
            R(g, RX + RC + Math.cos(a) * r, RY + RC + Math.sin(a) * r, 1, 1, C(Math.round(0x60 / (t + 1)), 0xb36bff));
        }
    }
}
```
