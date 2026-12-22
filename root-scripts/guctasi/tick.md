# guctasi.js — tick() (satır 831)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tick-2.md)

```javascript
// ---------------------------------------------------------------- ana dongu
function tick(c)
{
    var st = S(c);
    var cf = cfgGet(st);
    var tn = gnum(NS + "tn") + 1;
    var work = false;
    var i;

    mappet.set(NS + "tn", tn);
    mappet.set(NS + "beat", nowMs());

    var pl = mget(NS + "pl", []);

    for (i = 0; i < pl.length; i++)
    {
        var uid = pl[i];
        var p = onlineByUid(c, uid);

        if (!p) { pSet(uid, {bm: 0, ov: 0, nv: null, t: 0}); continue; }

        var P = pGet(uid);
        var set = setsGet(st, uid);

        try
        {
            stepBeam(c, st, cf, p, P, uid, set);
            stepOverdrive(c, st, cf, p, P, uid, set, tn);
            stepNova(c, st, cf, p, P, uid);
        }
        catch (err)
        {
            mappet.getLogger().error("G\u00dc\u00c7 s\u00fcre\u00e7 hatas\u0131: " + err);
            P.bm = 0;
        }

        pSet(uid, P);

        if (P.bm > 0 || P.ov || P.nv) work = true;
    }

    // efektler
    var fx = mget(NS + "fx", []);
    var nfx = [];

    for (i = 0; i < fx.length; i++)
    {
        var f = fx[i];
        var cp = onlineByUid(c, f.u);

        f.t++;

        if (!cp || f.t > f.m) continue;

        var cw = cp.getWorld();
        var frac = f.t / f.m;

        if (f.k === "ring") ring(cw, f.x, f.y, f.z, 1 + frac * f.r, 30, "witchMagic");
        else if (f.k === "shell") shell(cw, f.x, f.y, f.z, frac * f.r, 40, PURPLE);
        else if (f.k === "crack")
        {
            for (var k = 0; k < 8; k++)
            {
                var an = k * Math.PI / 4 + Math.sin(k * 7.3) * 0.2;
                var rr = frac * f.r;
```
