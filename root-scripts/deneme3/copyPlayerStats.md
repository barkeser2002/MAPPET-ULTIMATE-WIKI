# deneme3.js — copyPlayerStats() (satır 126)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
function copyPlayerStats(me, t)
{
    try
    {
        me.setWalkSpeed(t.getWalkSpeed());
        me.setFlySpeed(t.getFlySpeed());
        me.setHunger(t.getHunger());
        me.setSaturation(t.getSaturation());
        me.setXp(t.getXpLevel(), t.getXpPoints());
        return true;
    }
    catch (e) { return false; }
}
```
