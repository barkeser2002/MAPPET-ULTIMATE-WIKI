# KlonlanmaLal.js — playerVisualMorph() (satır 550)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function playerVisualMorph(player) {
    try {
        var morph = player.getMorph();
        if (morph) return copyMorph(morph);
    } catch (e1) {}

    try {
        return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + player.getSkin() + '",Settings:{Hands:1b}}');
    } catch (e2) {}

    try {
        return mappet.createMorph('{Name:"blockbuster.fred",Settings:{Hands:1b}}');
    } catch (e3) {}

    return null;
}
```
