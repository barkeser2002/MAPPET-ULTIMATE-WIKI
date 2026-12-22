# mask.js — headStack() (satır 185)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- maske mantigi
function headStack(p)
{
    try
    {
        var inv = p.getInventory();

        if (inv.size() < 40) return null;

        return inv.getStack(39);
    }
    catch (e) { return null; }
}
```
