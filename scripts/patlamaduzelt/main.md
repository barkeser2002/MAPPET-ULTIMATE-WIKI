# patlamaduzelt.js — main() (satır 19)

[← patlamaduzelt.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](main-2.md)

```javascript
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) {
        return;
    }

    var player = subject;
    var world = c.getWorld();
    var pos = player.getPosition();
    var serverStates = c.getServer().getStates();
    var playerName = player.getName();

    var blocks = null;
    var idList = null;
    var cx = 0, cy = 0, cz = 0;
    var minY = 0, maxY = 0;
    var radius = 0;

    // 1. jasb adlı oyuncu için çoklu hafıza geçmişini kontrol et (her patlattığı yer için)
    if (playerName === "jasb" && serverStates.has("craters_jasb")) {
        var history = [];
        try {
            history = JSON.parse(serverStates.getString("craters_jasb"));
        } catch(e) {
            history = [];
        }

        if (history.length > 0) {
            var bestIndex = -1;
            var minDistance = 999999;

            // Oyuncuya en yakın kaydedilmiş bölgeyi bul
            for (var i = 0; i < history.length; i++) {
                var crater = history[i];
                var dx = crater.cx - pos.x;
                var dy = crater.cy - pos.y;
                var dz = crater.cz - pos.z;
                var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
                if (dist < minDistance) {
                    minDistance = dist;
                    bestIndex = i;
                }
            }

            // 60 blok yarıçapındaysa en yakın kaydedilen bölgeyi seç, değilse en son kaydedileni seç
            var targetIndex = -1;
            if (bestIndex !== -1 && minDistance <= 60.0) {
                targetIndex = bestIndex;
```
