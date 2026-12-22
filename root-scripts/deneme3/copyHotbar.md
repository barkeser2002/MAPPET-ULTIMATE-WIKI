# deneme3.js — copyHotbar() (satır 141)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hotbar'daki 9 slotu ayni slot numaralarina kopyalar
function copyHotbar(me, t)
{
    try
    {
        var from = t.getInventory();
        var to = me.getInventory();

        for (var i = 0; i < 9; i++)
        {
            to.setStack(i, from.getStack(i).copy());
        }

        me.setHotbarIndex(t.getHotbarIndex()); // ayni slot secili olsun
        return true;
    }
    catch (e) { return false; }
}
```
