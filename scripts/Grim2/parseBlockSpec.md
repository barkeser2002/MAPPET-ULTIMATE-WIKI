# Grim2.js — parseBlockSpec() (satır 457)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

```javascript
function parseBlockSpec(text) {
    var parts = trim(text).split(/\s+/);
    var id = parts[0] || "minecraft:stone";
    var meta = 0;

    if (parts.length > 1 && isFinite(Number(parts[1]))) {
        meta = Math.max(0, Math.floor(Number(parts[1])));
    }

    if (id.indexOf(":") === -1) {
        id = "minecraft:" + id;
    }

    return { id: id, meta: meta };
}
```
