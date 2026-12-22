# sdaw.js — setMana() (satır 269)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function setMana(c, amount) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    if (amount < 0) {
        amount = 0;
    }
    if (amount > CFG.DEFAULT_MAX_MANA) {
        amount = CFG.DEFAULT_MAX_MANA;
    }

    var key = CFG.STORAGE_MANA_PREFIX + p.getName();
    mappet.set(key, amount);
}
```
