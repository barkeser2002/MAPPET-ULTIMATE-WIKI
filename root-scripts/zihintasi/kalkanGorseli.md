# zihintasi.js — kalkanGorseli() (satır 1029)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanGorseli(w, p, tt)
{
    var pos = p.getPosition();
    var a = tt * 0.2;

    for (var k = 0; k < 6; k++)
    {
        var an = a + k * Math.PI / 3;

        toz(w, pos.x + Math.cos(an) * 0.45, pos.y + 2.35 + Math.sin(tt * 0.1 + k) * 0.05, pos.z + Math.sin(an) * 0.45, ALTIN);
    }

    if (tt % 10 === 0) par(w, "endRod", pos.x, pos.y + 2.4, pos.z, 1, 0.2, 0.05, 0.2, 0.0);
}
```
