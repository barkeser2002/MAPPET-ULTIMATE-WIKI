# RuhDegistirmePolat.js — kilitle() (satır 104)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function kilitle(c, p)
{
    if (!AYAR.hareketKilidi) return;

    efektleriYenile(p);

    try { p.setWalkSpeed(0); } catch (err) {}
    try { p.setFlySpeed(0); } catch (err) {}

    c.getServer().getStates().setNumber("tk_kilit_" + String(p.getUniqueId()), 1);
}
```
