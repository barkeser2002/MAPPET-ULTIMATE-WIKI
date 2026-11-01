# KlonlanmaLal.js — createActorClone() (satır 193)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function createActorClone(c, owner, x, y, z, index) {
    try {
        var tag = mappet.createCompound("{NoAI:1b,Silent:1b,Invulnerable:1b,PersistenceRequired:1b}");
        var clone = c.getWorld().spawnEntity("blockbuster:actor", x, y, z, tag);

        if (!clone) {
            return { entity: null, error: "blockbuster:actor spawnEntity null" };
        }

        setupCommonClone(clone, owner, index);
        syncMorph(owner, clone);

        return { entity: clone, error: "" };
    } catch (e) {
        return { entity: null, error: String(e) };
    }
}
```
