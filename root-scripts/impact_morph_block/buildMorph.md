# impact_morph_block.js — buildMorph() (satır 34)

[← impact_morph_block.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildMorph(roll) {
    return mappet.createMorph(
        '{RemoveParentSpace:1b,Pose:{P:[0.0f,' + IMG_Y.toFixed(3) + 'f,0.0f],'
      + 'R:[0.0f,0.0f,' + roll.toFixed(3) + 'f],'
      + 'S:[' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f]},'
      + 'Texture:"' + IMG_URL + '",Name:"blockbuster.image",ForcedSettings:0b}'
    );
}
```
