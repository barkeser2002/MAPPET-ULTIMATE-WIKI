# phaseherobrinewhitegoku.js — buildPhaseMorph() (satır 36)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildPhaseMorph(active) {
    return '{Animation:{Animates:1b},Skin:"' + MORPH_SKIN + '",' +
        (active ? PHASE_POSE : '') +
        'BodyParts:[' + eyePart('0.125f') + ',' + eyePart('-0.125f') + '],' +
        'Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,' +
        'Abilities:["fire_proof","fly","hungerless","night_vision"],' +
        'Updates:1b,HP:10000,Attack:"null",Hostile:1b},' +
        'Name:"blockbuster.fred",ForcedSettings:1b}';
}
```
