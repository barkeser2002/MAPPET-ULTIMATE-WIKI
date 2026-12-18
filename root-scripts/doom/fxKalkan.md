# doom.js — fxKalkan() (satır 1694)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxKalkan(p, r, w, yr)
{
    // Oyuncuya bagli altigen kabarcik (billboard: her acidan kure gibi gorunur) + ayakta halka
    fxVarlik(p, fxResim("fx_kalkan.png", FXR.yesil, { s: yr * 2.1, alfa: 0.55 }), 12, 0, 0.95, 0, false);
    fxVarlik(p, fxResim("fx_halka.png", FXR.turkuaz, { bb: false, s: yr * 2, r: [90, 0, 0], don: r.t * 6 }), 12, 0, 0.05, 0, false);
}
```
