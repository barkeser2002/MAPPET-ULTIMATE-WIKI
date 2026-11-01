# MercanElArosWorldFade.js — applyGreyFallback() (satır 163)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyGreyFallback(player)
{
    if (player.isLivingBase())
    {
        var blindness = mappet.getPotion("blindness");

        if (blindness != null)
        {
            player.applyPotion(blindness, 45, 0, false);
        }
    }
}
```
