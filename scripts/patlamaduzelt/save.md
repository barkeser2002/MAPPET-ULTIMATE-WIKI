# patlamaduzelt.js — save() (satır 131)

[← patlamaduzelt.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](save-2.md)

```javascript
function save(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) {
        return;
    }

    var player = subject;
    var world = c.getWorld();
    var pos = player.getPosition();
    var serverStates = c.getServer().getStates();
    var playerName = player.getName();

    // Sadece jasb adlı oyuncu için kaydet
    if (playerName !== "jasb") {
        player.send("§c[Hafıza] §fBu komut sadece jasb adlı oyuncu tarafından kullanılabilir!");
        return;
    }

    var radius = 15; // 15 yarıçap = 30 blok çapında alanı hafızaya alır
    var rSq = radius * radius;
    var cx = Math.floor(pos.x);
    var cy = Math.floor(pos.y);
    var cz = Math.floor(pos.z);

    var blocks = []; 
    var idMap = {};
    var idList = [];
    var minY = 999;
    var maxY = -999;

    // Bulunulan alandaki blokları tara ve kaydet
    for (var dx = -radius; dx <= radius; dx++) {
        for (var dy = -radius; dy <= radius; dy++) {
            for (var dz = -radius; dz <= radius; dz++) {
                if (dx*dx + dy*dy + dz*dz <= rSq) {
                    var bx = cx + dx;
                    var by = cy + dy;
                    var bz = cz + dz;
                    if (by >= 0 && by <= 255) {
                        var state = world.getBlock(bx, by, bz);
                        if (state !== null && !state.isAir()) {
                            var id = state.getBlockId();
                            var idIdx = idMap[id];
                            if (idIdx === undefined) {
                                idIdx = idList.length;
                                idMap[id] = idIdx;
```
