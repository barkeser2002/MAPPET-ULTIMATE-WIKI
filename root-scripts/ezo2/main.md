# ezo2.js — main() (satır 214)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;

    var w = c.getWorld();
    var pos = p.getPosition();
    var ad = pName(p);
    var token = nowMs();

    var s = p.getStates();
    s.setNumber("yip_tok", token);

    snd(w, SES.hazir, pos.x, pos.y, pos.z, 1.2, 0.85);
    inisParticleCiz(w, pos.x, pos.y, pos.z, 0);

    var t = 0;
    var patladi = false;

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl || Number(pl.getStates().getNumber("yip_tok")) !== token) return;

            var pp = pl.getPosition();
            inisParticleCiz(ww, pp.x, pp.y, pp.z, t);
            if (t % 4 === 0) snd(ww, SES.ruzgar, pp.x, pp.y, pp.z, 0.9, 0.9 + Math.min(0.5, t * 0.02));

            if (!patladi && yereDegdiMi(ww, pp.x, pp.y, pp.z)) {
                patladi = true;
                abartiliYerParticle(ctx, pl, pp.x, pp.y, pp.z);
                return;
            }

            t++;
            if (t < CONFIG.takipSure) {
                ctx.scheduleScript(1, dongu);
            } else if (!patladi) {
                patladi = true;
                abartiliYerParticle(ctx, pl, pp.x, pp.y, pp.z);
            }
        } catch (e) {}
    });
}
```
