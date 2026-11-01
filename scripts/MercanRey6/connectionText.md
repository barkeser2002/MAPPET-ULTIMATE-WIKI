# MercanRey6.js — connectionText() (satır 313)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function connectionText(connections)
{
    if (connections.length === 0)
    {
        return "bag yok";
    }

    var names = [];

    for (var i = 0; i < connections.length; i++)
    {
        names.push(connections[i].name + "/" + connections[i].className + (connections[i].online ? "(online)" : "(son bilgi)"));
    }

    return names.join(", ");
}
```
