# ezoic_viltrumite.js — doThunderclap() (satır 305)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](doThunderclap-2.md)

```javascript
function doThunderclap(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "clap")) return;
    setCooldown(p, "clap");

    var w = c.getWorld();
    var look = p.getLook();
    var pos = p.getPosition();
    var eyeH = p.getEyeHeight();
    var sx = pos.x, sy = pos.y + eyeH * 0.5, sz = pos.z;

    p.swingArm();
    p.sendTitleDurations(0, 20, 8);
    p.sendTitle("§6§l💥 THUNDERCLAP 💥");

    // Alkış sesi
    w.playSound("minecraft:entity.lightning.thunder",    sx, sy, sz, 4.0, 0.5);
    w.playSound("minecraft:entity.generic.explode",      sx, sy, sz, 3.0, 0.6);
    w.playSound("minecraft:entity.firework.large_blast", sx, sy, sz, 3.0, 0.8);

    spawnFx(w, "hugeexplosion", sx, sy, sz, 1, 0, 0, 0, 0);

    // Yatay look vektörü (Y'yi düzelt)
    var lx = look.x, ly = look.y * 0.3, lz = look.z;
    var lLen = Math.sqrt(lx*lx + ly*ly + lz*lz);
    if (lLen > 0.01) { lx /= lLen; ly /= lLen; lz /= lLen; }

    // Sağ vektör (sweep genişliği için)
    var horizLen = Math.sqrt(lx*lx + lz*lz);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lz / horizLen; rightZ = -lx / horizLen; }

    var maxDist = 10;
    var sweepWidth = 2.5; // Yarım genişlik

    // Dalga ilerleyişi — her tick 2 blok
    var waveD = 0;
    var waveSpeed = 2.0;

    function sweepLoop(ctx) {
        if (waveD >= maxDist) return;
        var ww = ctx.getWorld();

        var d = waveD;
        var centerX = sx + lx * d;
        var centerY = sy + ly * d;
        var centerZ = sz + lz * d;

        // Sweep partikül çizgisi (genişlemeli)
```
