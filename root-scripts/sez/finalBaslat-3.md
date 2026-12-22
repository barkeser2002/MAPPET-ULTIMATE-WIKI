# sez.js — finalBaslat() (satır 712)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](finalBaslat-2.md)

```javascript
    c.scheduleScript(1, function dongu(ctx) {
        try {
            if (getStr("final_tok") !== S.tok) { geriDon(ctx, S, false); return; }
            var sc = S.sahneler[S.si];
            if (!sc) { geriDon(ctx, S, CONFIG.sonundaKick && !S.test); return; }
            var ww = ctx.getWorld();

            for (var e = 0; e < sc.olaylar.length; e++) if (sc.olaylar[e].t === S.st) { try { sc.olaylar[e].f(S, ctx); } catch (ee) {} }

            var cam = kameraSec(sc, S.st);
            var amp = sc.titre ? sc.titre(S.st) : 0;
            if (amp > 0) { cam.x += rnd(-amp, amp); cam.y += rnd(-amp, amp); cam.z += rnd(-amp, amp); cam.yaw += rnd(-amp, amp) * 3; cam.pitch += rnd(-amp, amp) * 2; }
            S.cam = cam;

            for (var i = 0; i < S.oyuncular.length; i++) {
                var pl = oyuncuAl(ctx, S.oyuncular[i].ad);
                if (pl) kameraKoy(ctx, pl, cam, S.tick === 0);
            }

            if (sc.her) { try { sc.her(S, ctx, S.st, ww); } catch (eh) {} }
            cisimleriGoster(S, ww);
            doomGoster(S, ww);
            makineCiz(S, ww);

            S.st++; S.tick++;
            if (S.st >= sc.N) { S.si++; S.st = 0; }
            ctx.scheduleScript(1, dongu);
        } catch (err) {
            try { runCmd(ctx, "tellraw " + S.sel + " " + JSON.stringify({ text: "[Sezon Finali] Hata: " + err, color: "red" })); } catch (x2) {}
            geriDon(ctx, S, false);
        }
    });
}
```
