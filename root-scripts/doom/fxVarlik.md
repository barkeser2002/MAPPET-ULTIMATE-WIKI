# doom.js — fxVarlik() (satır 1542)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Varliga bagli gosterir (varlikla birlikte hareket eder)
function fxVarlik(e, nbt, sure, dx, dy, dz, don)
{
    if (!fxHazir() || !e) return;

    FX.kalan--;

    try { e.displayMorph(fxMorph(nbt), Math.max(1, Math.round(sure)), dx || 0, dy || 0, dz || 0, 0, 0, !!don); }
    catch (err) { hataYaz("fx", err); FX.kalan = 0; }
}
```
