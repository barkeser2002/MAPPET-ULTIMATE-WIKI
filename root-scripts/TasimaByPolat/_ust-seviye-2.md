# TasimaByPolat.js — üst seviye kod

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var YENI_PARCA_NBT = '{R:[57.000008f,180.0f,0.0f],T:[0.31755114f,-0.44712448f,1.9816611f],Limb:"anchor"}';
// Anchor'a bağlı morpha uygulanacak poz (kolların açık durması vb.).
// Hedefin morphunun kendi pozu yerine bu poz kullanılır.
var ANCHOR_POZU_UYGULA = true;
var ANCHOR_POZU_NBT = '{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[30.0f,0.0f,-15.0f]},left_leg:{P:[2.0f,-12.0f,0.0f],R:[-15.0f,15.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f],R:[30.0f,0.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f],R:[63.0f,0.0f,0.0f]},left_arm:{P:[5.5f,-2.0f,0.0f],R:[30.0f,0.0f,15.0f]},right_leg:{P:[-2.0f,-12.0f,0.0f],R:[-15.0f,-15.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,15.96875f,-1.25f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}}';
// SENİN morphuna uygulanacak poz (el/kol duruşu, anchor eğimi).
// true iken morphunun kendi CustomPose'u bu pozla değiştirilir.
var OYUNCU_POZU_UYGULA = true;
var OYUNCU_POZU_NBT = '{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[15.0f,0.0f,0.0f]},left_leg:{P:[2.0f,-12.0f,0.0f],R:[30.0f,0.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f]},left_arm:{P:[5.5f,-2.5082335f,-0.50823295f],R:[45.0f,0.0f,0.0f],F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f],R:[15.0f,0.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,15.03125f,0.0f],R:[-18.000002f,0.0f,1.2E-5f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}}';
```
