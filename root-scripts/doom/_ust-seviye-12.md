# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 12/19 · [önceki](_ust-seviye-11.md) · [sonraki](_ust-seviye-13.md)

```javascript
// ============================================================================
//  YETKI, DURUM, ENERJI
// ============================================================================
// ============================================================================
//  HUD
// ============================================================================
// Minecraft varsayilan yazi tipinde dar harfler (digerleri 6 piksel ilerler)
var DAR = { "i": 2, "l": 3, "t": 4, "I": 4, "f": 5, "k": 5, " ": 4, ".": 2, ",": 2, ":": 2, "!": 2, "|": 2,
            "'": 3, "(": 5, ")": 5, "<": 5, ">": 5, "*": 5 };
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
```
