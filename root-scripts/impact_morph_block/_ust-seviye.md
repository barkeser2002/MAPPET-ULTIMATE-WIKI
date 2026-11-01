# impact_morph_block.js — üst seviye kod

[← impact_morph_block.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  IMPACT MORPH (SPIN via displayMorph) — player'a bakan + dönen resim
// ----------------------------------------------------------------------------
//  Senin ÇALIŞAN scriptlerindeki (ezoic_radyasyon.js / gojo_skills.js) kanıtlı
//  yöntem: world.displayMorph'u her tick çağırıp yaw/pitch parametresini
//  artırmak -> morph döner. Morph içindeki Pose R veya blok ile DEĞİL.
//
//  Bu sürüm: yaw = en yakın player'a bakar, pitch = döner. Blok/entity bırakmaz.
//  Kurulum: Mappet event'ine inline script koy, mermi "mp event trigger @s Portal".
// ============================================================================

// --- AYARLAR ---
var DURATION       = 60;    // efekt kaç tick sürsün 20t=1sn -> 60=3sn
var Y_OFFSET       = 4;     // resmi ayaktan kaç blok YUKARI koysun
var IMG_Y          = -2.8;  // resmin dikey ince ayarı (negatif = AŞAĞI)
var FRAME_TICKS    = 2;     // kaç tick'te bir güncellensin (2 = akıcı)
var SPIN_PER_FRAME = -24;   // her karede kaç derece dönsün (negatif = ters yön)
var SCALE          = 3.0;   // resim boyutu
var RANGE          = 96;    // kaç blok uzaktaki oyunculara gösterilsin
var IMG_URL        = "https://mutluresim.com/images/2026/07/25/e1nMoF.png";

// ORIENT / DÖNÜŞ AYARI:
//   SPIN_AXIS = "roll"  -> DİK durur, kendi düzleminde döner (magic-circle/pinwheel) [ÖNERİLEN]
//   SPIN_AXIS = "yaw"   -> yatay eksende döner
//   SPIN_AXIS = "pitch" -> takla atarak döner
var SPIN_AXIS      = "roll";
```
