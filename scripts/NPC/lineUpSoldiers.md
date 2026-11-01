# NPC.js — lineUpSoldiers() (satır 430)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](lineUpSoldiers-2.md)

```javascript
function lineUpSoldiers(c, player)
{
    var soldiers = getSoldiers(c);
    if (soldiers.size() === 0) return;
    
    var activeSoldiers = [];
    for (var i = 0; i < soldiers.size(); i++) {
        var s = soldiers.get(i);
        if (s && !isOmni(s)) {
            var mem = getMem(s.getUniqueId());
            if (!mem.bekle) activeSoldiers.push(s);
        }
    }
    var count = activeSoldiers.length;
    if (count === 0) return;

    var pp = player.getPosition();
    var yawRad = player.getYaw() * Math.PI / 180;
    var fwdX = -Math.sin(yawRad); var fwdZ =  Math.cos(yawRad);
    var rightX = -fwdZ; var rightZ =  fwdX;

    var centerX = pp.x + fwdX * LINE_FRONT;
    var centerZ = pp.z + fwdZ * LINE_FRONT;

    for (var i = 0; i < count; i++)
    {
        var soldier = activeSoldiers[i];

        var MAX_ROWS = 10;
        var SOLDIERS_PER_ROW = 5;
        var SOLDIERS_PER_BLOCK = MAX_ROWS * SOLDIERS_PER_ROW;

        var blockIndex = Math.floor(i / SOLDIERS_PER_BLOCK);
        var indexInBlock = i % SOLDIERS_PER_BLOCK;

        var row = Math.floor(indexInBlock / SOLDIERS_PER_ROW);
        var col = indexInBlock % SOLDIERS_PER_ROW;

        var blockH = 0;
        if (blockIndex > 0) blockH = Math.ceil(blockIndex / 2) * (blockIndex % 2 === 1 ? 1 : -1);

        var blockOffset = blockH * (SOLDIERS_PER_ROW + 1) * LINE_GAP;
        var soldiersInThisBlock = Math.min(SOLDIERS_PER_BLOCK, count - blockIndex * SOLDIERS_PER_BLOCK);
        var rowSize = Math.min(SOLDIERS_PER_ROW, soldiersInThisBlock - row * SOLDIERS_PER_ROW);
        var startOffset = -(rowSize - 1) / 2.0;

        var offset = blockOffset + (startOffset + col) * LINE_GAP;
```
