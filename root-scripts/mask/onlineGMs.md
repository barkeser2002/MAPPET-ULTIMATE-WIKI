# mask.js — onlineGMs() (satır 836)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- sayfalar
function onlineGMs(c, cf)
{
    var list = c.getServer().getAllPlayers();
    var out = [];

    for (var i = 0; i < list.size(); i++)
    {
        if (isGM(cf, String(list.get(i).getName()))) out.push(list.get(i));
    }

    return out;
}
```
