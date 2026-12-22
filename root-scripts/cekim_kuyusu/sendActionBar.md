# cekim_kuyusu.js — sendActionBar() (satır 104)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendActionBar(player, text)
{
    try
    {
        if (typeof player.sendActionBar === "function")
        {
            player.sendActionBar(text);
        }
    }
    catch (e) {}
}
```
