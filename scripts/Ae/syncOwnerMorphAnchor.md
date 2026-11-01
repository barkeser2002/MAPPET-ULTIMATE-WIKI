# Ae.js — syncOwnerMorphAnchor() (satır 777)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function syncOwnerMorphAnchor(owner, state)
{
    if (!owner || !state) return;

    state.ownerMorphNbt = morphNbtText(owner);
    state.ownerHadMorph = state.ownerMorphNbt !== "";
}
```
