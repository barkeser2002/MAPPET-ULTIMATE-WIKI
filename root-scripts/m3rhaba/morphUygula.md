# m3rhaba.js — morphUygula() (satır 414)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphUygula(p, snbt) {
    try {
        p.setMorph(mappet.createMorph(snbt));
        return true;
    } catch (e) {
        try {
            mappet.getLogger().error("Wesker morph hatasi: " + e);
        } catch (err) {}

        return false;
    }
}
```
