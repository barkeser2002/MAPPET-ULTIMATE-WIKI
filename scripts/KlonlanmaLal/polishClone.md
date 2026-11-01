# KlonlanmaLal.js — polishClone() (satır 397)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function polishClone(clone, owner, index) {
    syncMorph(owner, clone);
    syncItems(owner, clone);
    syncEffects(owner, clone);
    copyFlags(owner, clone);
}
```
