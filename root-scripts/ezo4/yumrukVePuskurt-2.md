# ezo4.js — yumrukVePuskurt() (satır 355)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](yumrukVePuskurt.md) · [sonraki](yumrukVePuskurt-3.md)

```javascript
    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var pp = pl.getPosition();
            var hp = null;
            try { hp = h.getPosition(); } catch (e2) {}

            var elX = pp.x + bak.x * 0.85;
            var elY = pp.y + 1.18;
            var elZ = pp.z + bak.z * 0.85;

            if (t < vurusTick) {
                yesilCizgi(ww, pp.x, pp.y + 1.15, pp.z, elX, elY, elZ, 0.22, 4, 0.12);
                yesil(ww, elX, elY, elZ, 16, 0.35);
                if (t === 1) snd(ww, SES.savur, pp.x, pp.y + 1.0, pp.z, 1.5, 0.85);
            } else if (!vuruldu) {
                vuruldu = true;
                var hedefX = hp ? hp.x : (pp.x + bak.x * 1.4);
                var hedefY = hp ? (hp.y + hh * 0.55) : (pp.y + 1.0);
                var hedefZ = hp ? hp.z : (pp.z + bak.z * 1.4);

                yesilCizgi(ww, pp.x, pp.y + 1.15, pp.z, hedefX, hedefY, hedefZ, 0.18, 8, 0.18);
                yesil(ww, hedefX, hedefY, hedefZ, 130, 1.35);
                yesilHalka(ww, hedefX, hedefY, hedefZ, 1.3, 28, 0.14);
                yesilHalka(ww, hedefX, (hp ? hp.y : onY) + 0.15, hedefZ, 1.8, 30, 0.16);

                snd(ww, SES.yumruk, hedefX, hedefY, hedefZ, 2.2, 0.75);
                snd(ww, SES.kemik, hedefX, hedefY, hedefZ, 1.8, 0.8);
                snd(ww, SES.bas, hedefX, hedefY, hedefZ, 1.6, 0.55);

                try {
                    if (CONFIG.hasar > 0) h.damage(CONFIG.hasar);
                } catch (eDam) {}
```
