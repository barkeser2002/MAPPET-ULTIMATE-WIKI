# NPCPolat.js — botKit() (satır 2086)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tüm kayıtlı slotları {esya, kask, gogus, bacak, bot} olarak döndürür
function botKit(player)
{
    var kit = {};

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        kit[SLOTLAR[i].id] = slotOku(player, SLOTLAR[i].key);
    }

    return kit;
}
```
