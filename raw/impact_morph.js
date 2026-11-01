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
  '{Name:"sequencer",Global:1b,ForcedSettings:0b,Offset:[0.0f,0.0f,0.0f],Morphs:{List:['
  + '{Random:0.0f,SetDuration:0b,Morph:{RemoveParentSpace:1b,Lighting:0b,Pose:{P:[0.0f,1.84375f,0.0f],S:[3.0f,3.0f,3.0f]},Shadow:0b,Animation:{Interp:10,Animates:1b,Duration:1},Texture:"https://share.bariskeser.com/e1nMoF.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b},Duration:1.0f,EndPoint:0b},'
  + '{Random:0.0f,SetDuration:0b,Morph:{RemoveParentSpace:1b,Lighting:0b,Pose:{P:[0.0f,1.84375f,0.0f],R:[0.0f,0.0f,-60.000004f],S:[3.0f,3.0f,3.0f]},Animation:{Interp:10,Animates:1b,Duration:1},Texture:"https://share.bariskeser.com/e1nMoF.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b},Duration:1.0f,EndPoint:0b}'
  + ']}}';

// Önbellek (her karede yeniden parse etmesin)
var _morph = null;
function getMorph() {
    if (_morph === null) {
        var nbt = (MORPH_MODE === "face") ? FACE_MORPH : MORPH_NBT;
        _morph = mappet.createMorph(nbt);
        if (_morph === null) return null;
    }
    return _morph;
}

function main(c)
{
    var s = c.getSubject();
    if (s === null) return;

    var pos = s.getPosition();

    var m = getMorph();
    if (m === null) {
        if (DEBUG) s.send("§c[test] morph PARSE EDILEMEDI (mode=" + MORPH_MODE + ") -> sequencer NBT bozuk");
        return;
    }

    if (DEBUG) s.send("§e[test] displayMorph mode=" + MORPH_MODE + " -> " + Math.floor(pos.x) + " " + (Math.floor(pos.y) + Y_OFFSET) + " " + Math.floor(pos.z) + " (" + EXPIRE + " tick)");

    // Çarpma noktasında morph'u göster (geçici, blok bırakmaz)
    c.getWorld().displayMorph(
        m,
        EXPIRE,
        pos.x, pos.y + Y_OFFSET, pos.z,
        YAW, 0,
        RANGE, null
    );
}
