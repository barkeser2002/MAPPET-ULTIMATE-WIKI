# MercanElArosWorldFade.js — clearGreyFallback() (satır 176)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearGreyFallback(player)
{
    if (player.isLivingBase())
    {
        var blindness = mappet.getPotion("blindness");

        if (blindness != null && player.hasPotion(blindness))
        {
            player.removePotion(blindness);
        }
    }
}
```
