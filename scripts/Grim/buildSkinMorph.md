# Grim.js — buildSkinMorph() (satır 409)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildSkinMorph(target, url) {
    url = trim(String(url || ""));

    var current = null;
    try { current = target.getMorph(); } catch (e1) {}

    if (current) {
        try {
            var nbt = mappet.toNBT(current);
            applyBlockbusterSkin(nbt, url);
            return mappet.createMorph(nbt);
        } catch (e2) {}
    }

    return null;
}
```
