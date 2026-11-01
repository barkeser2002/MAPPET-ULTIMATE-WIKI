# KlonlanmaLal.js — syncMorph() (satır 404)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function syncMorph(owner, clone) {
    try {
        var morph = playerVisualMorph(owner);
        if (morph) clone.setMorph(copyMorph(morph));
    } catch (e) {}
}
```
