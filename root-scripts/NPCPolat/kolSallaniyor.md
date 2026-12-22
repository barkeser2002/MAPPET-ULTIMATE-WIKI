# NPCPolat.js — kolSallaniyor() (satır 895)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncu şu an kol sallıyor mu? (yeni vuruş: isSwingInProgress + swingProgressInt)
function kolSallaniyor(player)
{
    try
    {
        var mc = player.getMinecraftEntity();

        return mc.field_82175_bq === true && mc.field_110158_av <= 2;
    }
    catch (err)
    {
        return false;
    }
}
```
