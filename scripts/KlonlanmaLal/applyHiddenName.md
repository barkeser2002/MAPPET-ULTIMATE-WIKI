# KlonlanmaLal.js — applyHiddenName() (satır 584)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyHiddenName(entity, name) {
    try {
        var mc = getMcEntity(entity);
        if (!mc) return;

        mc.setCustomNameTag(String(name));
        mc.setAlwaysRenderNameTag(false);
    } catch (e) {}
}
```
