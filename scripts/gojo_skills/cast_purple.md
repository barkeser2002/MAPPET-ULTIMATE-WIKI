# gojo_skills.js — cast_purple() (satır 463)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/14 · [sonraki](cast_purple-2.md)

```javascript
function cast_purple(c) {
    var player = c.getPlayer();
    if (!player) return;
    if (onCooldown(player, "purple")) return;
    setCooldown(player, "purple");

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

    // ---------- Ayarlar (DEV) ----------
    var CHARGE_TICKS   = 45;
    var MAX_DIST       = 140;    // çok uzun menzil
    var FLIGHT_SPEED   = 3.0;
    var EXPLODE_EVERY  = 20;     // her 20 blokta bir patlama
    var ORB_RADIUS     = 6.0;    // kocaman küre
    var KILL_RADIUS    = 18.0;
    var CORE_RADIUS    = 11.0;
    var TUNNEL_RADIUS  = 4.0;
    var CRATER_RADIUS  = 9;
    var BLAST_AOE      = 26.0;
    var DAMAGE_OUTER   = 500;
    var VOL_BIG = 6.0;
    var VOL_AMB = 2.0;

    // ---------- Morph'lar ----------
    // İkonik orblar: Blockbuster custom tekstür (URL)
    var morphBlue    = orbMorph("https://share.bariskeser.com/gojo/limitless_blue.png");
    var morphRed     = orbMorph("https://share.bariskeser.com/gojo/limitless_red.png");
```
