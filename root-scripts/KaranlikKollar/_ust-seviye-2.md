# KaranlikKollar.js — üst seviye kod

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//  Scripti TEKRAR ÇALIŞTIR: kollar kaybolur ve MORPH_KAPAT morph'una dönersin.
//
//  NASIL "VURDUN" ALGILIYOR: Mappet'te vuruş olayı olmadığı için her tick yakındaki
//  varlıkların canına bakılır. Canı düşen varlığa BAKIYORSAN (HIT_MENZIL içinde) vurmuş
//  sayılırsın.
// ============================================================================
// --- KİM KULLANABİLİR ---
var YETKILILER = [];   // boş bırakırsan herkes kullanabilir. Sınırlamak için: ["Oyuncu1", "Oyuncu2"]
// --- MORPH'LAR ---
// Açılınca:
var MORPH_AC = '{Skin:"https://resmim.net/cdn/2026/10/25/Hj172L.png",CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[45.0f,-45.0f,0.0f],F:1b},left_leg:{P:[2.0f,-12.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f]},left_arm:{P:[5.5f,-2.0f,0.0f],R:[45.0f,45.0f,0.0f],F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,16.0f,0.0f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,Abilities:["hungerless","night_vision","fly"],Updates:1b,HP:900,Attack:"knockback",Hostile:1b},Name:"blockbuster.alex",ForcedSettings:1b}';
// Kapanınca:
```
