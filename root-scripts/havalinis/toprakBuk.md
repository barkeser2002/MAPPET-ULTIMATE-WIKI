# havalinis.js — toprakBuk() (satır 87)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](toprakBuk-2.md)

```javascript
// ---------------------------------------------------------------------------
// TOPRAK BUKME ETKISI  -> geri yukleme isi dondurur (ya da null)
// ---------------------------------------------------------------------------
function toprakBuk(world, p) {
    var pos = p.getPosition();
    var cx = Math.floor(pos.x), cz = Math.floor(pos.z);
    var cy = Math.floor(pos.y - 0.05);           // ayagin altindaki blok

    var under = world.getBlock(cx, cy, cz);
    if (under === null || under.isAir() || !p.isOnGround()) {
        try { p.sendActionBar("\u00a7eBir blogun ustunde durmalisin!"); } catch (e) {}
        return null;
    }

    var saved = [];      // [x, y, z, idIndex, meta, ...]
    var ids = [];
    var done = {};
    var air = mappet.createBlockState("minecraft:air", 0);
    var R = CFG.RADIUS;

    function carve(x, z, depth) {
        var dx = x - cx, dz = z - cz;
        if (dx * dx + dz * dz > R * R) return;
        var top = null;
        for (var yy = cy + 2; yy >= cy - 2; yy--) {
            var b0 = world.getBlock(x, yy, z);
            var above = world.getBlock(x, yy + 1, z);
            if (b0 !== null && !b0.isAir() && (above === null || above.isAir())) { top = yy; break; }
        }
        if (top === null) return;
        for (var d = 0; d < depth; d++) {
            var y = top - d;
            var key = x + "," + y + "," + z;
            if (done[key]) continue;
            var b = isBreakable(world, x, y, z);
            if (b === null) break;
            var id = String(b.getBlockId());
            var idx = ids.indexOf(id);
            if (idx < 0) { ids.push(id); idx = ids.length - 1; }
            saved.push(x, y, z, idx, b.getMeta());
```
