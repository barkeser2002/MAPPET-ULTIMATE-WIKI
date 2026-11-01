# klon_siluet.js — copyMorph() (satır 753)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function copyMorph(morph)
{
    if (!morph) return null;

    try { return mappet.createMorph(mappet.toNBT(morph)); }
    catch (e1) {}

    return morph;
}
```
