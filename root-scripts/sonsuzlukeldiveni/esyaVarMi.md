# sonsuzlukeldiveni.js — esyaVarMi() (satır 280)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function esyaVarMi(p, esyaId)
{
    if (!esyaId) return true;

    try
    {
        var inv = p.getInventory();

        for (var i = 0; i < inv.size(); i++)
        {
            var s = inv.getStack(i);

            if (s !== null && s !== undefined && !s.isEmpty() && String(s.getItem().getId()) === esyaId) return true;
        }
    }
    catch (err) { }

    return false;
}
```
