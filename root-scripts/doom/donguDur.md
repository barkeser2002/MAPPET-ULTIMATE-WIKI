# doom.js — donguDur() (satır 578)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// tick > 0: o kadar tick'te sesi kisarak durdurur
function donguDur(p, r, ad, tick)
{
    if (!r.sesler || !r.sesler[ad]) return;

    var h = r.sesler[ad];

    delete r.sesler[ad];

    try
    {
        var w = p.getWorld();

        if (tick > 0) w.fadeAudio(h, 0, tick);
        else w.stopAudio(h);
    }
    catch (err) {}
}
```
