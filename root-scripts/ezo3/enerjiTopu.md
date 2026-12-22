# ezo3.js — enerjiTopu() (satır 1000)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](enerjiTopu-2.md)

```javascript
function enerjiTopu(c, targetName, start) {
    var ball = {
        x: start.x,
        y: start.y,
        z: start.z,
        dx: 0,
        dy: 0,
        dz: 1,
        tick: 0
    };

    function ucus(ctx) {
        var w = ctx.getWorld();
        var target = oyuncuBul(ctx, w, targetName);

        if (target) {
            var hedef = konum(target);
            hedef.y += 0.95;

            var yon = normalize(
                hedef.x - ball.x,
                hedef.y - ball.y,
                hedef.z - ball.z
            );

            ball.dx = yon.x;
            ball.dy = yon.y;
            ball.dz = yon.z;

            if (mesafe(ball, hedef) <= 1.0) {
                try {
                    target.damage(CONFIG.hasar);
                } catch (e1) {}

                try {
                    target.addMotion(
                        ball.dx * 0.65,
                        ball.dy * 0.55 + 0.18,
                        ball.dz * 0.65
                    );

                    target.setFallDistance(0);
                } catch (e2) {}

                carpmaBaslat(
                    ctx,
                    hedef.x,
                    hedef.y,
                    hedef.z,
                    0
                );

                snd(
                    w,
                    "entity.generic.explode",
                    hedef.x, hedef.y, hedef.z,
                    1.3, 0.7
                );

                return;
            }
        }

        var nx = ball.x + ball.dx * CONFIG.topHizi;
        var ny = ball.y + ball.dy * CONFIG.topHizi;
        var nz = ball.z + ball.dz * CONFIG.topHizi;
```
