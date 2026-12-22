# ezo7.js — morphUygula() (satır 687)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(p, snbt) {
    if (!p || !snbt) return false;

    try {
        p.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        try {
            mappet.getLogger().error("Doom Choke Morph: " + e);
        } catch (err) {}

        return false;
    }
}
```
