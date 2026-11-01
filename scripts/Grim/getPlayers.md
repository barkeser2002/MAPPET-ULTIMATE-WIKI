# Grim.js — getPlayers() (satır 695)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayers(c) {
    var out = [];
    try {
        var list = c.getServer().getAllPlayers();
        if (list.size) {
            for (var i = 0; i < list.size(); i++) out.push(list.get(i));
        } else if (list.length !== undefined) {
            for (var j = 0; j < list.length; j++) out.push(list[j]);
        }
        return out;
    } catch (e1) {}

    try {
        var ents = c.getServer().getEntities("@a");
        for (var k = 0; k < ents.size(); k++) out.push(ents.get(k));
    } catch (e2) {}

    return out;
}
```
