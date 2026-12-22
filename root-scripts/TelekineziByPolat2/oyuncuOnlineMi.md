# TelekineziByPolat2.js — oyuncuOnlineMi() (satır 206)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuOnlineMi(c, uuid)
{
    var tum = c.getServer().getAllPlayers();

    for (var i = 0; i < tum.length; i++)
    {
        if (tum[i] && tum[i].getUniqueId() === uuid) return true;
    }

    return false;
}
```
