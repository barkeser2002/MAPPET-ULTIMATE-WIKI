# Hector_Tudors.js — üst seviye kod

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 2/22 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
  + 'CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-6.0f,-2.0f,0.0f],C:16777215},'
  + 'left_leg:{P:[2.0f,-12.0f,0.0f],C:16777215},right_armwear:{P:[0.0f,-4.0f,0.0f]},'
  + 'outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f],C:16777215},'
  + 'body:{P:[0.0f,8.0f,0.0f],C:16777215},bodywear:{P:[0.0f,-6.0f,0.0f]},'
  + 'head:{P:[0.0f,-3.125f,0.0f],S:[2.0f,2.0f,2.0f]},left_arm:{P:[6.0f,-2.0f,0.0f],C:16777215},'
  + 'right_leg:{P:[-2.0f,-12.0f,0.0f],S:[0.0f,0.0f,0.0f],C:16777215},'
  + 'right_legwear:{P:[0.0f,-6.0f,0.0f],S:[0.0f,0.0f,0.0f]},'
  + 'anchor:{P:[0.0f,3.21875f,0.0f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},'
  + 'Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,'
  + 'Abilities:["hungerless","night_vision","fly"],Updates:1b,HP:1000,Attack:"null",Hostile:1b},'
  + 'Name:"blockbuster.eyes/fred",ForcedSettings:1b}';

// ---------------------------------------------------------------------
//  YETENEK TABLOSU (index = 1..20). Sadece görsel/metin verisi + cooldown.
//  Kast fonksiyonları aşağıda; dispatch castSelected() içinde switch ile.
// ---------------------------------------------------------------------
var SKILLS = [
    { k:"headcannon", s:"Kafa Topu",  f:"KAFA TOPU",        col:"§b", bg:0x10243a, d:"Hızlı kafa mermisi fırlatır; çarpınca patlar.",        cd:4000  },
    { k:"apocalypse", s:"Kıyamet",    f:"KIYAMET IŞINI",    col:"§5", bg:0x2a1140, d:"Dev kafa ışını; yol boyunca patlayarak ilerler.",      cd:45000 },
    { k:"lightning",  s:"Yıldırım",   f:"YILDIRIM",         col:"§e", bg:0x3a3410, d:"Baktığın noktaya gökten yıldırım indirir.",            cd:6000  },
```
