# zamankontrol.js — konumaTasi() (satır 622)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ORTAK: kilit duyarlı taşıma, felç efekti
// =====================================================================
function konumaTasi(e, x, y, z, pitch, yaw, yawHead)
{
    var kilitli = false;

    try { kilitli = e.isPositionLocked(); } catch (err) {}

    if (kilitli) { try { e.unlockPosition(); e.unlockRotation(); } catch (e1) {} }

    e.setPosition(x, y, z);
    e.setRotations(pitch, yaw, yawHead);

    if (kilitli) { try { e.lockPosition(x, y, z); e.lockRotation(yaw, pitch, yawHead); } catch (e2) {} }
}
```
