# deneme3.js — copyAttributes() (satır 83)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
function copyAttributes(me, t)
{
    var ok = false;

    for each (var name in ATTRIBUTES)
    {
        try
        {
            me.setModifier(name, t.getModifier(name));
            ok = true;
        }
        catch (e) { /* bu nitelik bu varlikta yok, gec */ }
    }
    return ok;
}
```
