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
var PITCH_FIX      = 0;     // yatıklık: 0 = tam dik (ayakta), 90 = yere yatay (halı gibi)
var YAW_FIX        = 0;     // yatay yön ince ayarı (yan bakıyorsa 90/180 dene)
var FACE_PLAYER    = true;  // true: dik dururken en yakın oyuncuya döner

var DEBUG          = false; // çalışınca false yap

// Resim morph'u — roll (Pose R Z) açısıyla, kendi düzleminde dönmesi için
function buildMorph(roll) {
    return mappet.createMorph(
        '{RemoveParentSpace:1b,Pose:{P:[0.0f,' + IMG_Y.toFixed(3) + 'f,0.0f],'
      + 'R:[0.0f,0.0f,' + roll.toFixed(3) + 'f],'
      + 'S:[' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f]},'
      + 'Texture:"' + IMG_URL + '",Name:"blockbuster.image",ForcedSettings:0b}'
    );
}

// Konuma en yakın oyuncu (yaw'ı ona bakması için)
function nearestPlayer(world, x, y, z) {
    var list = world.getEntities(x, y, z, RANGE);
    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);
        if (e.isPlayer()) return e;
    }
    return null;
}

function main(c)
{
    var s = c.getSubject();
    if (s === null) return;

    var pos = s.getPosition();
    var x = Math.floor(pos.x) + 0.5;
    var y = Math.floor(pos.y) + Y_OFFSET;
    var z = Math.floor(pos.z) + 0.5;

    if (DEBUG) s.send("§e[spin] basladi -> " + x + " " + y + " " + z);

    spinFrame(c, x, y, z, 0);
}

function spinFrame(c, x, y, z, tick)
{
    if (tick >= DURATION) return;

    var world = c.getWorld();
    var spin = ((tick / FRAME_TICKS) * SPIN_PER_FRAME) % 360;

    // player'a bakma yaw'ı
    var faceYaw = YAW_FIX;
    if (FACE_PLAYER) {
        var p = nearestPlayer(world, x, y, z);
        if (p !== null) {
            var pp = p.getPosition();
            faceYaw = Math.atan2(-(pp.x - x), (pp.z - z)) * 180 / Math.PI + YAW_FIX;
        }
    }

    var yaw = faceYaw, pitch = PITCH_FIX, roll = 0;
    if (SPIN_AXIS === "roll")       roll  = spin;          // dik durur, kendi düzleminde döner
    else if (SPIN_AXIS === "pitch") pitch = spin + PITCH_FIX;
    else                            yaw   = spin + YAW_FIX; // yatay eksende döner

    world.displayMorph(buildMorph(roll), FRAME_TICKS + 2, x, y, z, yaw, pitch, RANGE, null);

    c.scheduleScript(FRAME_TICKS, function (ctx) {
        spinFrame(ctx, x, y, z, tick + FRAME_TICKS);
    });
}
