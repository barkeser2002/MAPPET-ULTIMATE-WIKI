# impact_morph.js — üst seviye kod

[← impact_morph.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  IMPACT MORPH  (Blockbuster gun -> çarpma noktasında resim morph'u göster)
// ----------------------------------------------------------------------------
//  setblock/summon YERİNE Mappet displayMorph kullanır:
//    - Geçici (kendiliğinden kaybolur), ortada kalıcı blok/entity bırakmaz
//    - Tile-entity "id" derdi yok
//    - Dev NBT gun komut alanında bozulmaz (script içinde duruyor)
//
//  Kurulum: gun'ın çarpma (impact) event'ine bu script'i / bu event'i bağla.
//  Merkez = merminin/tetikleyenin konumu (senin "~ ~-2 ~" gibi).
// ============================================================================

// --- AYARLAR ---
var EXPIRE   = 100;  // morph kaç tick görünsün (20 tick = 1 sn) -> 100 = 5 sn (test için uzun)
var Y_OFFSET = 1;    // TEST için 1 (yerde görünsün). Gun'da -2 yapacaksın.
var YAW      = 0;    // yatay dönüş (derece)
var RANGE    = 96;   // kaç blok uzaktaki oyunculara gösterilsin
var DEBUG    = true; // çalıştığını chat'e yazar

// Hangi morph gösterilsin: "face" = bilinen-çalışan Billboard'lı düz resim (displayMorph testi)
//                          "real" = senin sequencer (animasyonlu) morph'un
var MORPH_MODE = "face";

// Bilinen-çalışan düz resim (bariskeser_skills.js ile aynı yapı)
var FACE_MORPH = '{RemoveParentSpace:1b,FacingMode:"lookat_xyz",Pose:{S:[2f,2f,2f]},Billboard:1b,Texture:"https://share.bariskeser.com/bariskafa.png",Name:"blockbuster.image",ForcedSettings:0b}';

// Senin sequencer morph'un
var MORPH_NBT =
```
