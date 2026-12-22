# DwayneItem.js — esyaOlustur() (satır 67)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// SNBT metninden eşya oluşturur; geçersizse null
function esyaOlustur(snbt)
{
    try
    {
        var item = mappet.createItem(mappet.createCompound(snbt));

        if (item === null || item === undefined || item.isEmpty()) return null;

        return item;
    }
    catch (err)
    {
        return null;
    }
}
```
