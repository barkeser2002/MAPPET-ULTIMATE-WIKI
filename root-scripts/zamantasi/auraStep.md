# zamantasi.js — auraStep() (satır 852)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function auraStep(me, st)
{
    if (gt % 4 !== 0) return;

    var p = me.getPosition();

    clockFx(me, p.x, p.y, p.z, 1.5, gt, false);

    for (var i = 0; i < 3; i++)
    {
        var a = gt * 0.07 + i * 2.094;
        var h = ((gt * 0.025) + i * 0.7) % 2.0;

        pc(me, p.x + Math.cos(a) * 0.7, p.y + h, p.z + Math.sin(a) * 0.7, h > 1.2 ? C_GOLD : C_GREEN);
    }

    if (gt % 60 === 0) pp(me, "endRod", p.x, p.y + 1.0, p.z, 0.5, 0.5, 0.5, 0.05, 6);
}
```
