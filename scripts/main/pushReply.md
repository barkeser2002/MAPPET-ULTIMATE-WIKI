# main.js — pushReply() (satır 273)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function pushReply(uuid, text) {
    var s = STATE[uuid];
    if (!s) return;
    s.history.push({ role: "model", parts: [{ text: text.replace(/§./g, "") }] });
    // satırları ekle
    var lines = text.split("\n");
    for (var i = 0; i < lines.length; i++) addLine(s, lines[i]);

    // GUI'yi tazelemek için oyuncuyu bul ve refresh
    try {
        var NpcAPI = Java.type("noppes.npcs.api.NpcAPI").Instance();
        var worlds = NpcAPI.getWorlds();
        for (var w = 0; w < worlds.length; w++) {
            var pls = worlds[w].getAllServerPlayers();
            for (var i = 0; i < pls.length; i++) {
                if (pls[i].getUUID().toString() === uuid) {
                    refreshGui(pls[i]);
                    return;
                }
            }
        }
    } catch (e) {}
}
```
