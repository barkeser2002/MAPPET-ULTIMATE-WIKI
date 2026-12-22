# ezo_kiskac.js — poseCal() (satır 384)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function poseCal(c, p, kfs, tick, mod) {
    try {
        var st = p.getStates();
        if (Number(st.getNumber(K_POSE)) === 1 && nowMs() - Number(st.getNumber(K_POSE + "_hb")) < 1500) return;
        var base = morphMetni(p);
        if (base === null) return;
        var baz = tabanHazirla(base), token = nowMs(), ad = pName(p), f = 0;
        var all = [{ t: 0, o: {} }].concat(kfs, [{ t: 1, o: {} }]);
        st.setNumber(K_POSE, 1);
        st.setNumber(K_POSE + "_tok", token);
        c.scheduleScript(1, function dongu(ctx) {
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;
            var ps = pl.getStates();
            if (Number(ps.getNumber(K_POSE + "_tok")) !== token) return;
            if (Number(ps.getNumber(K_POSE + "_iptal")) === token) {
                morphUygula(pl, base); ps.setNumber(K_POSE, 0); return;
            }
            ps.setNumber(K_POSE + "_hb", nowMs());
            if (f >= tick) { morphUygula(pl, base); ps.setNumber(K_POSE, 0); return; }
            var t = f / Math.max(1, tick - 1);
            var P = seqPoz(all, t);
            if (mod) mod(P, t);
            morphUygula(pl, nbtUret(baz, P));
            f++;
            ctx.scheduleScript(1, dongu);
        });
    } catch (e) {}
}
```
