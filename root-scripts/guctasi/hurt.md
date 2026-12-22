# guctasi.js — hurt() (satır 280)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function hurt(pl, e, dmg, cf)
{
    var d = dmg * cf.dmgX / 100;

    if (d <= 0) return;

    try { e.damageAs(pl, d); }
    catch (e1) { try { e.damage(d); } catch (e2) {} }
}
```
