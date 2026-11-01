# TelekinesiLal.js — getPlayers() (satır 565)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayers(c) {
    var out = [];
    try {
        var arr = c.getServer().getAllPlayers();
        if (arr && arr.length !== undefined) {
            for (var i = 0; i < arr.length; i++) out.push(arr[i]);
            return out;
        }
    } catch (e1) {}

    try {
        var list = c.getServer().getEntities("@a");
        for (var j = 0; j < list.size(); j++) out.push(list.get(j));
    } catch (e2) {}

    return out;
}
```
