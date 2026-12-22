# dashh.js — hucumuAc() (satır 37)

[← dashh.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// AC
// ============================================================================
function hucumuAc(c, oyuncu, states) {
    stateAyarla(states, "ss_hucum_active", true);

    oyuncu.send("\u00A7b\u00A7lHUCUM \u00A7aA\u00C7ILDI \u00A77- \u00F6n\u00fcne \u00e7\u0131kanlar u\u00e7acak!");
    guvenliKomut(oyuncu, "effect @s minecraft:speed 99999 " + HUCUM.SPEED_AMPLIFIER + " true");

    try {
        var pos = oyuncu.getPosition();
        oyuncu.playSound("minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.6);
    } catch (e) {}

    hucumDongu(c, states, 0);
}
```
