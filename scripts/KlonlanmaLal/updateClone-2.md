# KlonlanmaLal.js — updateClone() (satır 340)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](updateClone.md)

```javascript
    if (tick % MORPH_SYNC_INTERVAL === 0) syncMorph(owner, clone);
    if (tick % ITEM_SYNC_INTERVAL === 0) syncItems(owner, clone);
    if (tick % EFFECT_SYNC_INTERVAL === 0) syncEffects(owner, clone);

    if (ownerMoving && tick % 20 === index % 20) {
        var p = clone.getPosition();
        fx(world, "witchMagic", p.x, p.y + 1.0, p.z, 2, 0.12, 0.22, 0.12, 0.01);
    }
}
```
