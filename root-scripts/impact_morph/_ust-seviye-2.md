# impact_morph.js — üst seviye kod

[← impact_morph.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
  '{Name:"sequencer",Global:1b,ForcedSettings:0b,Offset:[0.0f,0.0f,0.0f],Morphs:{List:['
  + '{Random:0.0f,SetDuration:0b,Morph:{RemoveParentSpace:1b,Lighting:0b,Pose:{P:[0.0f,1.84375f,0.0f],S:[3.0f,3.0f,3.0f]},Shadow:0b,Animation:{Interp:10,Animates:1b,Duration:1},Texture:"https://share.bariskeser.com/e1nMoF.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b},Duration:1.0f,EndPoint:0b},'
  + '{Random:0.0f,SetDuration:0b,Morph:{RemoveParentSpace:1b,Lighting:0b,Pose:{P:[0.0f,1.84375f,0.0f],R:[0.0f,0.0f,-60.000004f],S:[3.0f,3.0f,3.0f]},Animation:{Interp:10,Animates:1b,Duration:1},Texture:"https://share.bariskeser.com/e1nMoF.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b},Duration:1.0f,EndPoint:0b}'
  + ']}}';

// Önbellek (her karede yeniden parse etmesin)
var _morph = null;
```
