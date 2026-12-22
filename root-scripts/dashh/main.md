# dashh.js — main() (satır 20)

[← dashh.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// TETIKLEME (ac/kapa)
// ============================================================================
function main(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;

    var states = oyuncu.getStates();
    var aktifMi = stateVarMi(states, "ss_hucum_active");

    if (aktifMi) {
        hucumuKapat(oyuncu, states);
    } else {
        hucumuAc(c, oyuncu, states);
    }
}
```
