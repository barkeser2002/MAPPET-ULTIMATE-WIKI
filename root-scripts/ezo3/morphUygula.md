# ezo3.js — morphUygula() (satır 672)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(p, snbt) {
    try {
        p.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        try {
            mappet.getLogger().error("Doom Morph: " + e);
        } catch (err) {}

        return false;
    }
}
```
