# doom.js — fxYer() (satır 1531)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dunyada bir noktada gosterir (sure tick)
function fxYer(w, nbt, sure, q, yaw, pitch)
{
    if (!fxHazir() || !q) return;

    FX.kalan--;

    try { w.displayMorph(fxMorph(nbt), Math.max(1, Math.round(sure)), q.x, q.y, q.z, yaw || 0, pitch || 0, CFG.fxMenzil); }
    catch (err) { hataYaz("fx", err); FX.kalan = 0; }
}
```
