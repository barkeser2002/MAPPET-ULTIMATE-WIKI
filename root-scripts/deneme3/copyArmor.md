# deneme3.js — copyArmor() (satır 159)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
function copyArmor(me, t)
{
    try
    {
        me.setArmor(
            t.getHelmet().copy(),
            t.getChestplate().copy(),
            t.getLeggings().copy(),
            t.getBoots().copy()
        );
        return true;
    }
    catch (e) { return false; }
}
```
