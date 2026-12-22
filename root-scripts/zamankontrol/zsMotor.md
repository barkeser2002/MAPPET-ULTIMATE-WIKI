# zamankontrol.js — zsMotor() (satır 1282)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   İŞ MOTORU: geri sarma + ileri atma (her tick)
// =====================================================================
function zsMotor(c)
{
    try { motorAdimi(c); } catch (err) { ctlSet("motor", false); hataGoster(c, "motor", err); }
}
```
