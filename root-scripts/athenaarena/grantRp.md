# athenaarena.js — grantRp() (satır 517)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function grantRp(c, st, F, pts)
{
    var pk = ATH + "pf." + F.uid;
    var pf = jget(st, pk, null);

    if (!pf) return 0;

    var dk = NS + "dr." + F.uid;
    var dr = jget(st, dk, {d: "", p: 0});

    if (dr.d !== dayKey()) { dr.d = dayKey(); dr.p = 0; }

    var give = Math.max(0, Math.min(pts, CFG.dailyRpCap - dr.p));

    if (give <= 0) return 0;

    var oldLv = levelOf(pf.pts);

    pf.pts += give;
    dr.p += give;
    jset(st, pk, pf);
    jset(st, dk, dr);

    if (levelOf(pf.pts) > oldLv) athNotify(c, F.uid, "Arena sayesinde seviye atlad\u0131n! Yeni seviyen: " + levelOf(pf.pts), "light_purple");

    return give;
}
```
