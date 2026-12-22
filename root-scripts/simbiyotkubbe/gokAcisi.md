# simbiyotkubbe.js — gokAcisi() (satır 205)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  G\u00dcNE\u015e Y\u00d6N\u00dc (Minecraft'\u0131n g\u00f6k a\u00e7\u0131s\u0131 form\u00fcl\u00fc) - sim\u00e7iyot sald\u0131r\u0131s\u0131 g\u00fcne\u015fin \u00fcst\u00fcnde ba\u015flar
// ---------------------------------------------------------------------
function gokAcisi(zaman)
{
    var t = ((zaman % 24000) + 24000) % 24000;
    var f = t / 24000 - 0.25;

    if (f < 0) f += 1;
    if (f > 1) f -= 1;

    var f1 = 1 - (Math.cos(f * Math.PI) + 1) / 2;

    return f + (f1 - f) / 3;
}
```
