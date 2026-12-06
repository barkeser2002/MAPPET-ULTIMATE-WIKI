# doom.js — panel() (satır 1117)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ayar panelini dogrudan acar
function panel(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c) || !yetkili(p)) return;

    try { panelAc(c, p); } catch (err) { hataYaz("panel", err); }
}
```
