# starrr.js — main() (satır 1)

[← starrr.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
        world.playSound("minecraft:block.beacon.deactivate", cx, cy, cz, 4.0, 0.5);
        world.playSound("minecraft:entity.illusion_illager.prepare_mirror", cx, cy + 1.0, cz, 1.0, 1.3);
        
        // Etraftaki oyuncuları listeye alıyoruz (Yazı ve ses efektleri için)
        var affectedPlayers = [];
        var entities = world.getEntities(cx, cy, cz, radius);
        for (var i = 0; i < entities.size(); i++) {
            var ent = entities.get(i);
            if (ent.isPlayer()) {
                affectedPlayers.push(ent.getName());
            }
        }

        // İSTEDİĞİN ÖZEL ALARM SESİ DEVREYE GİRİYOR
        c.executeCommand("playsound athenastudios:alarm ambient @a[r=30] " + cx + " " + cy + " " + cz + " 999 0.8");

        var orbitDuration = 200; // 10 Saniyelik şarj süresi (200 Tick)
        var expRadius = 40;     
        
        // --- 2. AŞAMA: SARMAL ANİMASYONU VE YANIP SÖNEN (FLASH) YAZI SİSTEMİ ---
        for (var t = 0; t < orbitDuration; t++) {
            (function(tick) {
                c.scheduleScript(tick, function(ctx) {
                    var cp = ctx.getPlayer();
                    if (!cp) return; 
                    var pos = cp.getPosition();

                    // YANIP SÖNME EFEKTİ: Her 20 tick'te (1 saniyede) bir yazıyı gösterip anında yok eder
                    if (tick % 20 === 0) {
                        for (var p = 0; p < affectedPlayers.length; p++) {
                            var pName = affectedPlayers[p];
                            // 0 fade-in, 10 tick ekranda kalma, 0 fade-out (Böylece çıkıp söner)
```
