# TelekinesiLal.js — restoreDue() (satır 460)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreDue(w, s, force) {
    var now = safeWorldTime(w);
    var kept = [];
    var changed = false;

    for (var i = 0; i < s.restores.length; i++) {
        var b = s.restores[i];
        if (!force && Number(b.at) > now) {
            kept.push(b);
            continue;
        }

        var state = mappet.createBlockState(String(b.id), Number(b.meta || 0));
        try {
            if (b.tile && String(b.tile).length > 0) {
                w.setTileEntity(b.x, b.y, b.z, state, mappet.createCompound(String(b.tile)));
            } else {
                w.setBlock(state, b.x, b.y, b.z);
            }
        } catch (e1) {
            try { w.setBlock(state, b.x, b.y, b.z); } catch (e2) {}
        }

        delete s.broken[blockKey(b.x, b.y, b.z)];
        if (i % 4 === 0) {
            fx(w, "spellWitch", b.x + 0.5, b.y + 0.5, b.z + 0.5, 6, 0.18, 0.18, 0.18, 0.02);
            w.playSound(SOUND_RESTORE, b.x + 0.5, b.y + 0.5, b.z + 0.5, 0.22, 1.8);
        }
        changed = true;
    }

    s.restores = kept;
    return changed;
}
```
