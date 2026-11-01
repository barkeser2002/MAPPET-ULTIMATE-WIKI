# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 1/13 · [sonraki](main-2.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world = c.getWorld();

    // ---------- Bakış vektörü + dik eksenler ----------
    var look  = player.getLook();
    var lookX = look.x, lookY = look.y, lookZ = look.z;

    var horizLen = Math.sqrt(lookX*lookX + lookZ*lookZ);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lookZ / horizLen; rightZ = -lookX / horizLen; }
    var upX =  lookY * rightZ;
    var upY =  lookZ * rightX - lookX * rightZ;
    var upZ = -lookY * rightX;

    // ---------- Oyuncu verileri ----------
    var pPos = player.getPosition();
    var eyeH = player.getEyeHeight();
    var cx = pPos.x + lookX * 3;
    var cy = pPos.y + eyeH + lookY * 3;
    var cz = pPos.z + lookZ * 3;

    // ---------- Ayarlar (HEPSİ BÜYÜTÜLDÜ) ----------
    var CHARGE_TICKS   = 45;
    var MAX_DIST       = 140;    // ÇOK uzun menzil (abartı)
    var FLIGHT_SPEED   = 3.0;    // daha hızlı ilerler
    var EXPLODE_EVERY  = 20;     // her 20 blokta bir patlama
    var ORB_RADIUS     = 6.0;    // KOCAMAN küre
    var KILL_RADIUS    = 18.0;   // sürekli AOE
    var CORE_RADIUS    = 11.0;   // anında ölüm bölgesi
    var TUNNEL_RADIUS  = 4.0;    // sürekli tünel yarıçapı
    var CRATER_RADIUS  = 9;      // patlama krateri yarıçapı
    var BLAST_AOE      = 26.0;   // patlama anında öldürme yarıçapı
    var DAMAGE_OUTER   = 500;    // dış bölge hasarı
    var VOL_BIG = 6.0;
    var VOL_AMB = 2.0;

    // ---------- Morph'lar ----------
    var morphBlue    = mappet.createMorph('{Name:"block",Block:"minecraft:lapis_block"}');
```
