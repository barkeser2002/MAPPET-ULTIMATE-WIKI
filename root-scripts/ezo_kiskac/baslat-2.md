# ezo_kiskac.js — baslat() (satır 634)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](baslat.md) · [sonraki](baslat-3.md)

```javascript
        if (tick > T3 && tick < T5) {
            P.rax += Math.sin(tick * 1.7) * amp;
            P.raz += Math.cos(tick * 1.3) * amp * 0.6;
        }
    });

    var lock = null, lockLift = 0, blastB = null, zeminY = tp0.y, t = 0;
    var yon = Math.atan2(pp0.z - tp0.z, pp0.x - tp0.x);

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(adC);
            var bitir = false, tpos = null;
            if (!pl || Number(pl.getStates().getNumber("yt_tok")) !== token) bitir = true;
            if (!bitir) { try { tpos = h.getPosition(); } catch (e0) { bitir = true; } }
            if (!bitir && t < T5) {
                try { if (h.getHp() <= 0) bitir = true; } catch (e1) {}
                if (!bitir) {
                    var pq = pl.getPosition(), ddx = tpos.x - pq.x, ddz = tpos.z - pq.z;
                    if (Math.sqrt(ddx * ddx + ddz * ddz) > CONFIG.kopmaMesafesi) bitir = true;
                }
            }
            if (bitir) {
                if (pl) yesil(ctx.getWorld(), (tpos ? tpos.x : pl.getPosition().x), (tpos ? tpos.y + 1 : pl.getPosition().y + 1), (tpos ? tpos.z : pl.getPosition().z), 20, 1.2);
                temizle(ctx, adC, h, token);
                return;
            }
            pl.getStates().setNumber("yt_hb", nowMs());

            var Bc;
            if (lock && t < T5) Bc = { x: lock.x, y: lock.y + lockLift + hh * 0.5, z: lock.z };
            else if (blastB) Bc = blastB;
            else Bc = { x: tpos.x, y: tpos.y + hh * 0.5, z: tpos.z };

            var pp = pl.getPosition();
            yon = Math.atan2(pp.z - Bc.z, pp.x - Bc.x);
```
