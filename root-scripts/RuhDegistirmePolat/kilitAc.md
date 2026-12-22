# RuhDegistirmePolat.js — kilitAc() (satır 116)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function kilitAc(c, p)
{
    efektAl(p, "slowness");
    efektAl(p, "jump_boost");

    try { p.resetWalkSpeed(); } catch (err) {}
    try { p.resetFlySpeed(); } catch (err) {}

    c.getServer().getStates().reset("tk_kilit_" + String(p.getUniqueId()));
}
```
