# ezo3.js — enerjiTopu() (satır 1000)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](enerjiTopu.md)

```javascript
        if (blokTemasi(w, nx, ny, nz)) {
            carpmaBaslat(ctx, nx, ny, nz, 0);

            snd(
                w,
                "block.stone.break",
                nx, ny, nz,
                1.0, 0.8
            );

            return;
        }

        ball.x = nx;
        ball.y = ny;
        ball.z = nz;
        ball.tick++;

        enerjiKure(
            w,
            ball.x,
            ball.y,
            ball.z,
            0.31,
            ball.tick
        );

        // Topun arkasındaki yeşil enerji izi

        for (var i = 1; i <= 6; i++) {
            var back = i * 0.17;

            toz(
                w,
                ball.x - ball.dx * back,
                ball.y - ball.dy * back,
                ball.z - ball.dz * back,
                i % 2 === 0 ? KOYU_YESIL : YESIL,
                1
            );
        }

        if (ball.tick % 3 === 0) {
            fx(
                w, "happyVillager",
                ball.x, ball.y, ball.z,
                2, 0.15, 0.15, 0.15, 0.02
            );
        }

        if (ball.tick >= CONFIG.topOmru) {
            carpmaBaslat(
                ctx,
                ball.x,
                ball.y,
                ball.z,
                0
            );

            return;
        }

        ctx.scheduleScript(1, ucus);
    }

    c.scheduleScript(1, ucus);
}
```
