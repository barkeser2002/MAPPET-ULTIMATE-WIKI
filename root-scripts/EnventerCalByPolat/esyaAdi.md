# EnventerCalByPolat.js — esyaAdi() (satır 52)

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function esyaAdi(stack)
{
    var ad = stack.getDisplayName();

    if (!ad)
    {
        ad = stack.getItem().getId();
    }

    return ad + " x" + stack.getCount();
}
```
