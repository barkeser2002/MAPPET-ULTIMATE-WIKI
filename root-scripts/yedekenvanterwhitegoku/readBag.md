# yedekenvanterwhitegoku.js — readBag() (satır 29)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function readBag(player) {
    var root = player.getEntityData();
    var present = root.has("PlayerPersisted");
    var persisted = present ? root.getCompound("PlayerPersisted") : mappet.createCompound();
    var saved = persisted.has(BAG.key) ? JSON.parse(String(persisted.getString(BAG.key))) : {};
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        throw new Error("Çanta kaydı okunamadı.");
    }
    return {root: root, present: present, persisted: persisted, slots: saved};
}
```
