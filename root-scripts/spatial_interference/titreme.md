# spatial_interference.js — titreme() (satır 575)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kamera titremesi
function titreme(c, p, L)
{
    var ad = String(p.getName());
    var adim = 4 + Math.round(L * 2);
    var amp = 0.5 + L * 0.45;

    function dur(i)
    {
        if (i >= adim) return;

        var pp = oyuncuBul(c, ad);

        if (pp === null) return;

        try
        {
            pp.setRotations(
                Number(pp.getPitch()) + (Math.random() - 0.5) * amp,
                Number(pp.getYaw()) + (Math.random() - 0.5) * amp * 1.4,
                Number(pp.getYawHead()) + (Math.random() - 0.5) * amp * 1.4
            );
        }
        catch (err) {}

        sonra(c, 1, function () { dur(i + 1); });
    }

    dur(0);
}
```
