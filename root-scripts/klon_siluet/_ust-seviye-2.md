# klon_siluet.js — üst seviye kod

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//                        bir iz. %100'de seyreltme kapalidir (net kopya).
//
//  MAPPET GUI KURULUMU:
//    1) saves/<DUNYA>/mappet/scripts/klon_siluet.js olarak kaydet.
//    2) Custom Item -> "On Right Click" -> bu script, entry function = "main".
//    3) Komut:  /mp script exec @s klon_siluet.js
//               /mp script exec @s klon_siluet.js menu    (sadece menu)
//               /mp script exec @s klon_siluet.js kapat   (zorla kapat)
// =====================================================================

// --------------------- SABIT (menude olmayan) AYARLAR ----------------
var MOVE_EPS     = 0.06;   // bunun altinda "duruyor" sayilir (sprint bayragi takili kalsa bile)
var TP_GUARD     = 3.0;    // bundan hizli sicrama = teleport, o tick atlanir
var PEAK_BASE    = 0.40;   // kalibrasyon tabani (vanilla sprint ustu)
var PEAK_DECAY   = 0.995;  // olculen tavan hizin sonme orani (yavas dususu)
var GHOST_MIN    = 1;      // en yavasta bir karede kac siluet
var LIFE_MIN     = 4;      // en yavasta siluet omru (tick)
var STEP_SLOW    = 2;      // yavasken kac tick'te bir siluet birakilsin
var Y_OFFSET     = 0.0;    // siluet yukseklik kaydirmasi
var USE_PITCH    = false;  // true -> siluet kafa acisiyla egilir (kotu durur)
var MORPH_SYNC   = 10;     // kac tick'te bir morph tazelensin
var PARTICLE_N   = 2;
var TOGGLE_SOUND = true;

// ------------------------ MENUDEN AYARLANANLAR -----------------------
// CFG_VER degistirilirse tum ayarlar varsayilana doner.
var CFG_VER = 2;

var OPTS = [
    { id:"ghost", st:"sil_ghost", def:3,    min:1,    max:10,  step:1,    dec:0,
      name:"§bYogunluk",  suf:" siluet",
```
