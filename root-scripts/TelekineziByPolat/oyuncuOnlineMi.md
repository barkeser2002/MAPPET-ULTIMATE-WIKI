# TelekineziByPolat.js — oyuncuOnlineMi() (satır 282)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Oyuncu hala sunucuda mi? ---
function oyuncuOnlineMi(c, uuid)
{
    var tum = c.getServer().getAllPlayers();

    for (var i = 0; i < tum.length; i++)
    {
        if (tum[i] && tum[i].getUniqueId() === uuid)
        {
            return true;
        }
    }

    return false;
}
```
