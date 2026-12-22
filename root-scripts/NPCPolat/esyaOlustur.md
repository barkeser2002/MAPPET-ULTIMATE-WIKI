# NPCPolat.js — esyaOlustur() (satır 2109)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// SNBT metninden eşya oluşturur; geçersizse null döner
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
