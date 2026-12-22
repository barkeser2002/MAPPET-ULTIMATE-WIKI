# sdaw.js — getMana() (satır 252)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function getMana(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return 0;
    }

    var key = CFG.STORAGE_MANA_PREFIX + p.getName();
    var value = mappet.get(key);

    if (value === null || value === undefined) {
        setMana(c, CFG.DEFAULT_MAX_MANA);
        return CFG.DEFAULT_MAX_MANA;
    }

    return Number(value);
}
```
