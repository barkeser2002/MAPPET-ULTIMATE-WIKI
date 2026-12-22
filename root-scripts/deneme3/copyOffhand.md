# deneme3.js — copyOffhand() (satır 174)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
function copyOffhand(me, t)
{
    try
    {
        me.setOffItem(t.getOffItem().copy());
        return true;
    }
    catch (e) { return false; }
}
```
