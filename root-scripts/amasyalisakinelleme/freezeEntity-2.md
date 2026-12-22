# amasyalisakinelleme.js — freezeEntity() (satır 846)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](freezeEntity.md)

```javascript
    if (fx) {
        dust(w, pos.x, pos.y + 1, pos.z);
        burst(w, "crit", pos.x, pos.y + 1, pos.z, 25, 0.4, 0.8, 0.4, 0.2);
        sound(w, "minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 0.4, 2.0);

        try {
            owner.sendActionBar("§e» §f" + e.getName() + " §edondu");
        } catch (ex6) {
        }
    }

    logAction("FREEZE", owner.getName() + " -> " + e.getName());
}
```
