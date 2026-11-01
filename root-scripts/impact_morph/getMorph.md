# impact_morph.js — getMorph() (satır 36)

[← impact_morph.js](index.md) · [← Master](../../wiki.md)

```javascript
function getMorph() {
    if (_morph === null) {
        var nbt = (MORPH_MODE === "face") ? FACE_MORPH : MORPH_NBT;
        _morph = mappet.createMorph(nbt);
        if (_morph === null) return null;
    }
    return _morph;
}
```
