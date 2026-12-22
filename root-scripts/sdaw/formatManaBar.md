# sdaw.js — formatManaBar() (satır 291)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function formatManaBar(current, max) {
    var filled = Math.round((current / max) * CFG.MANA_BAR_LENGTH);
    if (filled < 0) {
        filled = 0;
    }
    if (filled > CFG.MANA_BAR_LENGTH) {
        filled = CFG.MANA_BAR_LENGTH;
    }

    var bar = "§b";
    for (var i = 0; i < CFG.MANA_BAR_LENGTH; i++) {
        if (i === filled) {
            bar += "§8";
        }
        bar += (i < filled) ? CFG.MANA_BAR_FILLED_CHAR : CFG.MANA_BAR_EMPTY_CHAR;
    }

    return bar;
}
```
