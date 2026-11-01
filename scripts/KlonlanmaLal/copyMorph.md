# KlonlanmaLal.js — copyMorph() (satır 539)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function copyMorph(morph) {
    if (!morph) return null;
    try { return MorphUtils.copy(morph); } catch (e) {}

    try {
        return mappet.createMorph(morph.toNBT());
    } catch (e1) {}

    return morph;
}
```
