# denemeke.js — dodgeDongu() (satır 38)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// ANA DONGU (her tick)
// ============================================================================
function dodgeDongu(c, states, token, oncekiCan, bekleme) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;
    if (!stateVarMi(states, "ss_dodge_acik")) return;

    // Ust uste acilip kapanmada eski dongu kendini bitirsin
    try {
        if (states.has("ss_dodge_token") && states.getNumber("ss_dodge_token") !== token) return;
    } catch (e) {}

    var can = oyuncuCan(oyuncu);
    var vurulma = 0;
    try { vurulma = oyuncu.getMinecraftEntity().field_70737_aN; } catch (e1) {}

    var vuruldu = (bekleme <= 0) && (can < oncekiCan || vurulma > 0);

    if (vuruldu) {
        dodgeUygula(oyuncu, states);
        can = oyuncuCan(oyuncu);
        bekleme = DODGE.BEKLEME_TICK;
    } else if (bekleme > 0) {
        bekleme--;
    }

    c.scheduleScript(1, function (ctx) {
        dodgeDongu(ctx, states, token, can, bekleme);
    });
}
```
