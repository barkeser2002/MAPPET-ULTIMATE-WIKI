# zamankontrol.js — sureliSesCal() (satır 710)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureliSesCal(c, dunya, olay, x, y, z, ses, ton)
{
    try { dunya.playSound(olay, x, y, z, ses, ton); } catch (err) {}
}
```
