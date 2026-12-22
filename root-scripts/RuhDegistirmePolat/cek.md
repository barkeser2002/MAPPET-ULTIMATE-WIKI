# RuhDegistirmePolat.js — cek() (satır 370)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Birbirine doğru yürütme (her iki oyuncuya karşılıklı itme)
function cek(a, b, dx, dz, dxz)
{
    var gu = AYAR.yurumeGucu * Math.min(1, dxz / 3 + 0.3);
    var ux = dx / dxz;
    var uz = dz / dxz;

    a.addMotion(ux * gu, a.isOnGround() ? 0.06 : 0, uz * gu);
    b.addMotion(-ux * gu, b.isOnGround() ? 0.06 : 0, -uz * gu);
}
```
