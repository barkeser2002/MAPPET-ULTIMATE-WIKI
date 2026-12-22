# cekim_kuyusu.js — getLook() (satır 166)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function getLook(player)
{
    try
    {
        var look = player.getLook();

        if (look && typeof look.x === "number")
        {
            return look;
        }
    }
    catch (e) {}

    return { x: 0, y: 0, z: 0 };
}
```
