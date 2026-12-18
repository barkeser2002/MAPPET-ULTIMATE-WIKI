# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 13/26 · [önceki](_ust-seviye-12.md) · [sonraki](_ust-seviye-14.md)

```javascript
// ============================================================================
//  CEKIRDEK DONGU
// ============================================================================
// ============================================================================
//  DOOM GORUNUMU  (Blockbuster morph'u)
// ============================================================================
// Doom karakteri (Blockbuster "fred" morph'u, govde parcalari EzoicDarkHood, EzoicGauntletB ve cape).
// Degistirmek icin Morph menusunden morph'un NBT'sini kopyalayip buraya tek tirnak icinde yapistir (satirlara bolmek
// gerekmez). "" = morph giydirme.
var DOOM_MORPH =
    '{Hitbox:{Eye:0.9f,Sneak:1.89f,Enabled:1b,Height:1.8f},Keybind:200,Animation:{Interp:21,Animates:1b,Duration:30},Skin:"https://mutluresim.com/images/20' +
    '26/12/06/epBJlX.png",CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-6.0f,-2.0f,0.0f]},left_leg:{P:[2.0f,-12.0f,0.0f]},right_armwear:{P:[0.0f,' +
    '-4.0f,0.0f],C:16777215},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P' +
    ':[0.0f,8.0f,0.0f]},left_arm:{P:[6.0f,-2.0f,0.0f]},right_leg:{P:[-2.0f,-12.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,16.0f,0.0f],C:' +
    '16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},BodyParts:[{S:[0.75f,0.75f,0.75f],T:[0.0f,1.648438f,0.0f],Limb:"body",Morph:{Skin:"https://mutluresim.c' +
    'om/images/2026/11/27/eR9PtQ.png",CustomPose:{Size:[1.0f,1.0f,1.0f],Poses:{cloak_gem:{G:1.0f},rtail2_cube:{S:[0.0f,0.0f,0.0f]},cape_top:{S:[0.0f,0.0f,0' +
    '.0f]},hood_cover:{S:[0.0f,0.0f,0.0f]},hat_base:{S:[0.0f,0.0f,0.0f]},right_arm_base:{S:[0.0f,0.0f,0.0f]},left_arm_base:{S:[0.0f,0.0f,0.0f]},body_base:{' +
```
