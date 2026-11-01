# gojo_purple.js — main() (satır 9)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

Parça 1/14 · [sonraki](main-2.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world  = c.getWorld();
    var server = c.getServer();

    // ---------- Bakış vektörü + perpendicular axes ------------------
    var look  = player.getLook();
    var lookX = look.x, lookY = look.y, lookZ = look.z;

    // right: yatay düzlemde look'a dik
    var horizLen = Math.sqrt(lookX*lookX + lookZ*lookZ);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lookZ / horizLen; rightZ = -lookX / horizLen; }

    // up = look × right (orthonormal third axis)
    var upX = lookY * rightZ;
    var upY = lookZ * rightX - lookX * rightZ;
    var upZ = -lookY * rightX;

    // ---------- Oyuncu verileri ------------------------------------
    var pPos  = player.getPosition();
    var pName = player.getName();
    var eyeH  = player.getEyeHeight();

    // Enerjinin birleşeceği merkez (göz hizasının 3 blok önü)
    var bx = pPos.x + lookX * 3;
    var by = pPos.y + eyeH + lookY * 3;
    var bz = pPos.z + lookZ * 3;

    // ---------- Ayarlar --------------------------------------------
    var chargeDuration  = 40;    // 2 saniye şarj
    var maxDistance     = 30;    // ışın menzili (blok)
    var flightSpeed     = 2.0;   // blok / tick
    var killRadius      = 8.0;   // AOE yarıçapı
    var coreRadius      = 3.0;   // çekirdek tam-ölüm yarıçapı
    var implosionTicks  = 12;    // hiçliğe karışma süresi (cinematic implosion)

    // Ses seviyeleri (lokal yarıçapa göre dengelenmiştir)
    var VOL_IMPACT = 4.0;   // büyük patlamalar
    var VOL_AMB    = 1.5;   // ambient
```
