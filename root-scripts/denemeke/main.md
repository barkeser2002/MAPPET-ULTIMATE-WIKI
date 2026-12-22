# denemeke.js — main() (satır 16)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// TETIKLEME (ac/kapa)
// ============================================================================
function main(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;
    if (oyuncu.getName() !== DODGE.OYUNCU_ADI) return;

    var states = oyuncu.getStates();

    if (stateVarMi(states, "ss_dodge_acik")) {
        stateSil(states, "ss_dodge_acik");
        oyuncu.send("\u00A7c\u00A7lDODGE: \u00A74KAPALI");
    } else {
        stateAyarla(states, "ss_dodge_acik", true);
        var token = Math.floor(Math.random() * 1000000000);
        try { states.setNumber("ss_dodge_token", token); } catch (e) {}
        oyuncu.send("\u00A7a\u00A7lDODGE: \u00A72A\u00C7IK");
        dodgeDongu(c, states, token, oyuncuCan(oyuncu), 0);
    }
}
```
