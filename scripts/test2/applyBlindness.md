# test2.js — applyBlindness() (satır 66)

[← test2.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyBlindness(player)
{
    var blindness = mappet.getPotion("blindness");

    if (blindness != null)
    {
        player.applyPotion(blindness, 999999, 0, false);
    }
}
```
