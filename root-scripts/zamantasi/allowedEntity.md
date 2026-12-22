# zamantasi.js — allowedEntity() (satır 258)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  HEDEFLEME
// ---------------------------------------------------------------------
function allowedEntity(s, st, e)
{
    var n = e.getName();
    var pl = e.isPlayer();

    if (n === s.getName() || st.allies[n]) return false;
    if (pl && !st.opts.players) return false;
    if (!pl && !st.opts.mobs) return false;
    if (e.getMaxHp() > BOSS_HP || e.getMaxHp() <= 0) return false;

    return true;
}
```
