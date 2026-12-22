# athenaarena.js — settle() (satır 453)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dereceli / savas maclarinin sonucu: reyting, RP puani, cephe skoru
function settle(c, st, B, wside)
{
    var W = B[wside], L = B[other(wside)];
    var out = {rated: false};

    if (!(B.mode === "rk" || B.mode === "war") || !B.rated) return out;

    var sw = statsGet(st, W.uid, W.n), sl = statsGet(st, L.uid, L.n);
    var ea = 1 / (1 + Math.pow(10, (sl.r - sw.r) / 400));
    var d = Math.max(1, Math.round(CFG.kFactor * (1 - ea)));

    sw.r += d;
    sl.r = Math.max(100, sl.r - d);
    sw.w++;
    sl.l++;
    sw.st++;
    sl.st = 0;
    sw.bs = Math.max(sw.bs, sw.st);
    statsSet(st, W.uid, sw);
    statsSet(st, L.uid, sl);

    out.rated = true;
    out.d = d;
    out.rw = sw.r;
    out.rl = sl.r;

    // gunluk RP limiti ile puan ver
    var pw = grantRp(c, st, W, CFG.winPts);
    var pl = grantRp(c, st, L, CFG.losePts);

    out.pw = pw;
    out.pl = pl;

    var pk = pairKey(W.uid, L.uid);
    var pr = jget(st, pk, {d: "", n: 0});

    if (pr.d !== dayKey()) { pr.d = dayKey(); pr.n = 0; }

    pr.n++;
    jset(st, pk, pr);

    if (B.mode === "war" && W.fac && L.fac)
    {
        var wk = warKey(W.fac, L.fac);
        var ws = jget(st, wk, {a: Math.min(W.fac, L.fac), b: Math.max(W.fac, L.fac), sa: 0, sb: 0, n: 0});

        if (W.fac === ws.a) ws.sa++;
        else ws.sb++;

        ws.n++;
        jset(st, wk, ws);

        var fw = jget(st, ATH + "f." + W.fac, null), fl = jget(st, ATH + "f." + L.fac, null);

        if (fw && fl)
        {
            athLog(st, "Muharebe: " + W.cn + " [" + fw.tg + "], " + L.cn + " [" + fl.tg + "] kar\u015f\u0131s\u0131nda zafer kazand\u0131!");
            out.war = "[" + fw.tg + "] " + (W.fac === ws.a ? ws.sa : ws.sb) + " - " + (W.fac === ws.a ? ws.sb : ws.sa) + " [" + fl.tg + "]";
        }
    }

    return out;
}
```
