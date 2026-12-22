# KaranlikKollar.js — üst seviye kod

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var MORPH_KAPAT = '{Sneak:1b,Skin:"https://resmim.net/cdn/2026/10/25/Hj172L.png",CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[45.0f,-45.0f,0.0f],F:1b},left_leg:{P:[2.0f,-12.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f]},left_arm:{P:[5.5f,-2.0f,0.0f],R:[45.0f,45.0f,0.0f],F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,16.0f,0.0f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,Abilities:["hungerless","night_vision","fly"],Updates:1b,HP:900,Attack:"knockback",Hostile:1b},Name:"blockbuster.alex",ForcedSettings:1b}';
// --- VURUŞ ALGILAMA ---
var HIT_YARICAP    = 8;     // etrafındaki bu mesafedeki (blok) varlıkların canı izlenir
var HIT_MENZIL     = 6;     // bakışın bu mesafedeki canı düşen varlığa denk gelirse "vurdum" sayılır
var VURUS_KONI     = 0.75;  // tam nişan olmasa da bakış yönüne bu kadar yakınsa (1 = tam karşı, 0.75 ≈ 41°) vuruş sayılır
// --- SAVURMA ---
var SAVURMA_MESAFE = 10;    // vurulan kaç blok ileri savrulsun (bakış yönünde)
var SAVURMA_TICK   = 10;    // savrulma kaç tick sürsün (10 tick = yarım saniye; 10 blok / 10 tick = tick başına 1 blok)
var SAVURMA_YAY    = 0.8;   // savrulurken en fazla kaç blok yükselsin (hafif yay çizer)
var SAVURMA_BEKLE  = 3;     // kol hedefe çarpana kadar kaç tick geçsin (sonra savrulma başlar)
var SAVURMA_KILIT  = 14;    // fırlatma bittikten sonra kaç tick YENİ vuruş algılanmasın (üst üste vurunca zincirleme fırlatmayı engeller)
```
