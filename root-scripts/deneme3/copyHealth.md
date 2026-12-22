# deneme3.js — copyHealth() (satır 72)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
function copyHealth(me, t)
{
    try
    {
        me.setMaxHp(t.getMaxHp());
        me.setHp(t.getHp());
        return true;
    }
    catch (e) { return false; }
}
```
