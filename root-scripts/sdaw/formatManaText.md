# sdaw.js — formatManaText() (satır 286)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function formatManaText(c) {
    var current = getMana(c);
    return "§b✦ Mana: §f" + current + " / " + CFG.DEFAULT_MAX_MANA + " §b" + formatManaBar(current, CFG.DEFAULT_MAX_MANA);
}
```
