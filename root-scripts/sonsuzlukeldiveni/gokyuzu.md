# sonsuzlukeldiveni.js — gokyuzu() (satır 561)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- g\u00f6ky\u00fcz\u00fc: g\u00fcn bat\u0131m\u0131 + f\u0131rt\u0131na
function gokyuzu(ws, seq, el, CH)
{
    var hedef = 12600;
    var k = clamp(el / CH, 0, 1);
    var dim;

    if (seq.tf < 0)
    {
        for (dim in ws)
        {
            if (ws.hasOwnProperty(dim)) { try { seq.tf = Number(ws[dim].getTime()); } catch (err) { seq.tf = 6000; } break; }
        }

        if (seq.tf < 0) seq.tf = 6000;
    }

    var delta = (((hedef - seq.tf) % 24000) + 24000) % 24000;

    for (dim in ws)
    {
        if (!ws.hasOwnProperty(dim)) continue;

        try
        {
            ws[dim].setGameRule("doDaylightCycle", false);
            ws[dim].setRaining(true);
            ws[dim].setTime(Math.floor(seq.tf + delta * k));
        }
        catch (e2) { }
    }
}
```
