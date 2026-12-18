# doom.js — fxAdim() (satır 1575)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxAdim(c, p, r, w)
{
    FX.kalan = CFG.fxButce;

    if (!r.fx || r.fx.length === 0) return;

    var kalan = [];

    for (var i = 0; i < r.fx.length; i++)
    {
        var x = r.fx[i];

        if (x.t <= r.t) { try { x.f(w); } catch (err) { hataYaz("fx", err); } }
        else kalan.push(x);
    }

    r.fx = kalan;
}
```
