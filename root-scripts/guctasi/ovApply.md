# guctasi.js — ovApply() (satır 612)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ovApply(pl, L)
{
    pl.applyPotion(mappet.getPotion("strength"), 60, L, false);
    pl.applyPotion(mappet.getPotion("resistance"), 60, Math.max(0, L - 1), false);
    pl.applyPotion(mappet.getPotion("speed"), 60, Math.min(2, Math.max(0, L - 1)), false);
    pl.applyPotion(mappet.getPotion("jump_boost"), 60, Math.min(2, L), false);
    pl.applyPotion(mappet.getPotion("haste"), 60, L, false);
}
```
