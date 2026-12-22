# ezo8.js — morphUygula() (satır 629)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(p, snbt) {
    if (!p || !snbt) return false;

    try {
        p.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        try {
            mappet.getLogger().error("Doom Release Morph: " + e);
        } catch (err) {}

        return false;
    }
}
```
