# lokipaket.js — gercekGirdi() (satır 715)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  DURUM ALGILAMA
// ---------------------------------------------------
function gercekGirdi(p)
{
    return {
        // Creative'de yerde isFlying() true kalabilir; ayak yerdeyse "ucuyor" sayma (inis tetiklensin)
        ucuyor: p.isFlying() && !p.isOnGround(),
        yerde: p.isOnGround(),
        egil: p.isSneaking(),
        kos: p.isSprinting(),
        su: p.isInWater()
    };
}
```
