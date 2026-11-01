# HologramMenu.js — kalkanAktifEt() (satır 308)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](kalkanAktifEt-2.md)

```javascript
function kalkanAktifEt(c, player)
{
    if (mappet.get(CONFIG.kalkan_state))
    {
        player.send("§e§l[E.N.S.] Kalkan zaten aktif!");
        return;
    }

    var runId = new Date().getTime();
    mappet.set(CONFIG.kalkan_state, true);
    mappet.set(CONFIG.kalkan_runid, runId);
    player.send("§a§l[E.N.S.] Bölge koruma kalkanı aktif!");

    var minX = Math.min(CONFIG.kalkan_min.x, CONFIG.kalkan_max.x);
    var maxX = Math.max(CONFIG.kalkan_min.x, CONFIG.kalkan_max.x);
    var minY = Math.min(CONFIG.kalkan_min.y, CONFIG.kalkan_max.y);
    var maxY = Math.max(CONFIG.kalkan_min.y, CONFIG.kalkan_max.y);
    var minZ = Math.min(CONFIG.kalkan_min.z, CONFIG.kalkan_max.z);
    var maxZ = Math.max(CONFIG.kalkan_min.z, CONFIG.kalkan_max.z);

    var cx = (minX+maxX)/2;
    var cy = (minY+maxY)/2;
    var cz = (minZ+maxZ)/2;
    var rx = (maxX-minX)/2;
    var ry = (maxY-minY)/2;
    var rz = (maxZ-minZ)/2;

    // tarama yarıçapı — bölgenin en geniş köşegeni + biraz fazla
    var taramaR = Math.sqrt(rx*rx + ry*ry + rz*rz) + CONFIG.kalkan_sinir_mesafe + 5;

    var S = CONFIG.kalkan_sinir_mesafe;
    var G = CONFIG.kalkan_itme_gucu;

    function kalkanLoop(ctx)
    {
        if (!mappet.get(CONFIG.kalkan_state)) return;
        if (Number(mappet.get(CONFIG.kalkan_runid)) !== Number(runId)) return;

        var world = ctx.getWorld();

        // --- Yüzey partikülleri (Karesel/Grid Görünümü) ---
        var step = 5;
        // X-Y yüzeyleri
        for (var px = minX; px <= maxX; px += step) {
            for (var py = minY; py <= maxY; py += step) {
```
