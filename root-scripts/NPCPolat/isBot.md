# NPCPolat.js — isBot() (satır 511)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function isBot(uuid, bots)
{
    for (var i = 0; i < bots.length; i++)
    {
        if (String(bots[i].getUniqueId()) === String(uuid)) return true;
    }

    return false;
}
```
