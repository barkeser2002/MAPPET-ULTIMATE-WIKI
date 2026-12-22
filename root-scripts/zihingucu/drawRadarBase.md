# zihingucu.js — drawRadarBase() (satır 1419)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawRadarBase(g)
{
    R(g, RX - 1, RY - 1, RS + 2, RS + 2, C(0xff, 0x3b2a66));
    R(g, RX, RY, RS, RS, C(0xff, 0x0a0714));
    GR(g, RX, RY, RS, RS, C(0x30, 0x5a2d91), C(0x00, 0x5a2d91));

    for (var ring = 1; ring <= 3; ring++)
    {
        var rr = RR * ring / 3;

        for (var k = 0; k < 48; k++)
        {
            var a = k * Math.PI / 24;

            R(g, RX + RC + Math.cos(a) * rr, RY + RC + Math.sin(a) * rr, 1, 1, C(ring === 3 ? 0x90 : 0x50, 0x8a6ad8));
        }
    }

    R(g, RX + RC, RY + 2, 1, RS - 4, C(0x28, 0x8a6ad8));
    R(g, RX + 2, RY + RC, RS - 4, 1, C(0x28, 0x8a6ad8));

    // ben (ucgen) + ileri yonu
    R(g, RX + RC - 1, RY + RC - 1, 3, 3, C(0xff, 0xffffff));
    R(g, RX + RC, RY + RC - 4, 1, 3, C(0xff, 0xffffff));
    TX(g, "\u00d6N", RX + RC, RY + 3, 0x8a6ad8, 0.5, 0);
}
```
