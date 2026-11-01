# klon_siluet.js — startLoop() (satır 549)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](startLoop-2.md) · [sonraki](startLoop-4.md)

```javascript
        var trig    = mode === 0 ? sprintB : (mode === 1 ? fast : (sprintB && fast));
        var draw    = !teleport && moving && trig && ghost;

        var count = 0;

        if (draw)
        {
            // 0 = MOVE_EPS, 1 = olculen tavan hiz
            var t = (speed - MOVE_EPS) / (hi - MOVE_EPS);
            if (t < 0) t = 0; else if (t > 1) t = 1;

            var step = STEP_SLOW - Math.round(t * (STEP_SLOW - 1));
            if (step < 1) step = 1;

            if (tick % step === 0)
            {
                count = Math.round(GHOST_MIN + (ghostMax - GHOST_MIN) * t);
                if (count < 1) count = 1;

                var lifeLo = Math.min(LIFE_MIN, lifeMax);
                var life   = Math.round(lifeLo + (lifeMax - lifeLo) * t);
                var yaw    = faceMove ? (Math.atan2(-dx, dz) * 180 / Math.PI) : pl.getYaw();
                var pit    = USE_PITCH ? pl.getPitch() : 0;
                var w      = ctx.getWorld();

                // Siluetleri onceki konum ile simdiki konum arasina yay:
                // i = 0 en geride (en once sonecek), i = count-1 en yakin.
                for (var i = 0; i < count; i++)
                {
                    // Saydamlik 2. katman: bazi kareleri atla -> solgun/hayalet iz
                    if (alpha < 1 && Math.random() > alpha) continue;

                    var f  = count === 1 ? 0 : (i / count);
                    var gx = prevX + dx * f;
                    var gy = prevY + dy * f + Y_OFFSET;
                    var gz = prevZ + dz * f;

                    var lf = Math.round(life * (i + 1) / count);
                    if (lf < 2) lf = 2;
```
