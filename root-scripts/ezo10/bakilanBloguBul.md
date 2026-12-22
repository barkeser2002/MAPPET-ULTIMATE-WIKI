# ezo10.js — bakilanBloguBul() (satır 132)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakilanBloguBul(w, p, maxDist) {
    var pos = p.getPosition();
    var look = p.getLook();
    var eyeX = Number(pos.x);
    var eyeY = Number(pos.y) + Number(p.getEyeHeight());
    var eyeZ = Number(pos.z);

    var lx = Number(look.x), ly = Number(look.y), lz = Number(look.z);
    var len = Math.sqrt(lx * lx + ly * ly + lz * lz);
    if (len < 0.0001) return null;
    lx /= len; ly /= len; lz /= len;

    var adim = 0.25;
    var toplamAdim = Math.floor(maxDist / adim);
    for (var i = 1; i <= toplamAdim; i++) {
        var d = i * adim;
        var x = eyeX + lx * d;
        var y = eyeY + ly * d;
        var z = eyeZ + lz * d;
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
        try {
            var blk = w.getBlock(bx, by, bz);
            var id = String(blk.getBlockId());
            if (!gecirgen(id)) {
                return { x: bx + 0.5, y: by + 0.5, z: bz + 0.5, bx: bx, by: by, bz: bz };
            }
        } catch (e) {}
    }

    var sonX = eyeX + lx * Math.min(maxDist, 20);
    var sonZ = eyeZ + lz * Math.min(maxDist, 20);
    var sonY = yuzeyY(w, sonX, sonZ, eyeY);
    return {
        x: sonX, y: sonY, z: sonZ,
        bx: Math.floor(sonX), by: Math.floor(sonY), bz: Math.floor(sonZ)
    };
}
```
