# ezo4.js — oyuncuPozOynat() (satır 331)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuPozOynat(c, ad, kfs, tick) {
    try {
        var pl0 = c.getServer().getPlayer(ad);
        if (!pl0) return;
        var base = morphMetni(pl0);
        if (base === null) return;
        var baz = tabanHazirla(base), token = nowMs(), f = 0;
        var all = [{ t: 0, o: {} }].concat(kfs, [{ t: 1, o: {} }]);
        pl0.getStates().setNumber(K_POSE + "_ptok", token);
        c.scheduleScript(1, function dongu(ctx) {
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl || Number(pl.getStates().getNumber(K_POSE + "_ptok")) !== token) return;
            if (f >= tick) { morphUygula(pl, base); return; }
            var t = f / Math.max(1, tick - 1);
            morphUygula(pl, nbtUret(baz, seqPoz(all, t)));
            f++;
            ctx.scheduleScript(1, dongu);
        });
    } catch (e) {}
}
```
