# dashh.js — hucumuKapat() (satır 54)

[← dashh.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// KAPAT
// ============================================================================
function hucumuKapat(oyuncu, states) {
    stateSil(states, "ss_hucum_active");

    oyuncu.send("\u00A7b\u00A7lHUCUM \u00A7cKAPANDI\u00A77.");
    guvenliKomut(oyuncu, "effect @s minecraft:speed 0");
}
```
