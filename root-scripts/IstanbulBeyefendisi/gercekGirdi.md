# IstanbulBeyefendisi.js — gercekGirdi() (satır 814)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  DURUM ALGILAMA
// ---------------------------------------------------
function gercekGirdi(p)
{
    return {
        ucuyor: p.isFlying(),
        yerde: p.isOnGround(),
        egil: p.isSneaking(),
        kos: p.isSprinting(),
        su: p.isInWater()
    };
}
```
