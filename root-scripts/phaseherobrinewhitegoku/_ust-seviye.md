# phaseherobrinewhitegoku.js — üst seviye kod

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
var MAX_DISTANCE = 24;
var STEP = 0.125;
var WALL_REACH = 1.75;
var ACTIVE_STATE = "eternal.phase.active";
var SESSION_PREFIX = "eternal.phase.session.";

var MORPH_SKIN = "https://r.resimlink.com/dA7t0C5EVL1c.png";
var EYE_TEXTURE = "https://r.resimlink.com/bJm1z6eXfMVW.png";

var PHASE_POSE =
    'CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{' +
    'right_arm:{P:[-6.0f,-2.0f,0.0f],C:-1593835521},' +
    'left_leg:{P:[2.0f,-12.0f,0.0f],C:-956301313},' +
    'right_armwear:{P:[0.0f,-4.0f,0.0f]},' +
    'outer:{P:[0.0f,4.0f,0.0f]},' +
    'left_legwear:{P:[0.0f,-6.0f,0.0f]},' +
    'body:{P:[0.0f,8.0f,0.0f],C:-1442840577},' +
    'bodywear:{P:[0.0f,-6.0f,0.0f]},' +
    'head:{P:[0.0f,8.0f,0.0f],C:-1778384897},' +
    'left_arm:{P:[6.0f,-2.0f,0.0f],C:-2097152001},' +
    'right_leg:{P:[-2.0f,-12.0f,0.0f],C:-1291845633},' +
    'right_legwear:{P:[0.0f,-6.0f,0.0f]},' +
    'anchor:{P:[0.0f,16.0f,0.0f],C:16777215},' +
    'left_armwear:{P:[0.0f,-4.0f,0.0f]}}},';

var PHASE_MORPH_NBT = '{Hitbox:{Eye:0.9f,Sneak:1.65f,Enabled:1b,Height:1.8f,Width:0.01f},' +
    buildPhaseMorph(true).substring(1);
var NORMAL_MORPH_NBT = buildPhaseMorph(false);
```
