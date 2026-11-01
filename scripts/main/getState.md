# main.js — getState() (satır 45)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function getState(player) {
    var id = player.getUUID().toString();
    if (!STATE[id]) {
        STATE[id] = {
            history: [],
            apiKey: loadKey(id),
            mode: "chat",        // chat | apikey
            convo: [],           // ekranda gösterilen son satırlar
            lastInput: ""
        };
    }
    return STATE[id];
}
```
