# klon_siluet.js — ghostMorphOf() (satır 711)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function ghostMorphOf(p, st)
{
    var custom = customNbt(st);

    if (custom !== "")
    {
        try { var m = mappet.createMorph(custom); if (m) return m; } catch (e) {}
    }

    return visualMorph(p);
}
```
