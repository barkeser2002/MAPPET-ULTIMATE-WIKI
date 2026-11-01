# ezoic_viltrumite.js — doStomp() (satır 674)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](doStomp-2.md)

```javascript
function doStomp(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "stomp")) return;
    setCooldown(p, "stomp");

    var w = c.getWorld();
    var pos = p.getPosition();

    p.sendTitleDurations(0, 25, 8);
    p.sendTitle("§6§l💀 SEISMIC STOMP 💀");

    // Yukarı fırlat
    p.addMotion(0, 1.8, 0);
    w.playSound("minecraft:entity.firework.launch", pos.x, pos.y, pos.z, 2.0, 0.5);
    spawnFx(w, "cloud", pos.x, pos.y, pos.z, 10, 0.5, 0.1, 0.5, 0.05);

    // Yere inmeyi bekle
    var waitT = 0;
    var phase = 0; // 0=yükseliş, 1=düşüş bekle

    function stompWait(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        waitT++;

        if (waitT > 100) return; // Timeout

        var onG = pp.isOnGround();

        if (phase === 0) {
            // Yükselme fazı — yerde değilken faz 1'e geç
            if (!onG && waitT > 3) phase = 1;
            ctx.scheduleScript(1, stompWait);
            return;
        }

        // Düşüş fazı — yere değince STOMP
        if (!onG) {
            // Düşerken hızlandır
            pp.addMotion(0, -0.3, 0);

            var ppos = pp.getPosition();
            spawnFx(ctx.getWorld(), "flame", ppos.x, ppos.y, ppos.z, 2, 0.1, 0.1, 0.1, 0.02);
            ctx.scheduleScript(1, stompWait);
            return;
        }

        // === YERE ÇARPTI ===
        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var cx = ppos.x, cy = ppos.y, cz = ppos.z;

        pp.executeCommand("mp event trigger @s ezoicfly3");
        pp.setFallDistance(0);
```
