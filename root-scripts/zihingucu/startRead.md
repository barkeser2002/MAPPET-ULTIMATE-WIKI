# zihingucu.js — startRead() (satır 1050)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](startRead-2.md)

```javascript
function startRead(c, p, t)
{
    if (!t || !t.isLivingBase() || t.isSame(p))
    {
        p.send(CHAT + "\u00a7cOkunacak bir zihin bulunamad\u0131.");

        return false;
    }

    if (t.getDimension() !== p.getDimension()) { p.send(CHAT + "\u00a7cHedef farkl\u0131 bir boyutta."); return false; }

    var pp = p.getPosition(), tp = t.getPosition();
    var dist = dist3(pp, tp);

    if (dist > READ_RANGE) { p.send(CHAT + "\u00a7cHedef menzil d\u0131\u015f\u0131nda (" + Math.round(dist) + " / " + READ_RANGE + " blok)."); return false; }

    if (focusSync(p) < READ_COST) { p.send(CHAT + "\u00a7cOkuma i\u00e7in yeterli odak\u0131n yok."); return false; }

    var partial = false, decoy = false, tname = t.isPlayer() ? nm(t) : String(t.getName());

    if (t.isPlayer())
    {
        var res = intrusion(c, p, t, "oku");

        if (!res.ok) { focusAdd(p, -READ_COST * 0.5); return false; }

        partial = res.partial;
        decoy = res.decoy;

        if (!res.partial && !res.decoy && !isTrusted(t, nm(p))) senseRead(p, t);
    }

    focusAdd(p, -READ_COST);

    var name = nm(p);
    var L = jget("mz.loop." + name) || { tok: 0, age: 0 };
    var dur = clamp(pcfg(p, "time"), 5, 60) * 20;

    if (L.read) endRead(p, L, "yeni okuma");

    L.age = L.age || 0;
    L.read = {
        uuid: String(t.getUniqueId()), name: tname, tname: t.isPlayer() ? tname : "", start: L.age, until: L.age + dur,
        partial: partial, decoy: decoy, depth: 1,
        lx: tp.x, ly: tp.y, lz: tp.z, vx: 0, vy: 0, vz: 0, last: "", lastAt: 0, lastAlert: -999, tn: 0
    };

    jset("mz.loop." + name, L);
    ensureLoop(c, p);
```
