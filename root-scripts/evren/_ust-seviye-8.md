# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 8/17 · [önceki](_ust-seviye-7.md) · [sonraki](_ust-seviye-9.md)

```javascript
    else noFactionView(S, c, p, nav);
};
ROUTES.fc = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), act = parts[1], r;
    if (act === "create")
    {
        if (nav.d.col === undefined) { toast(nav, "Bir renk se\u00e7.", TH.red); return true; }
        r = createFaction(c, name, nav.d["in.name"], Number(nav.d.col), nav.d.em === undefined ? 0 : Number(nav.d.em));
        toast(nav, r.msg, r.ok ? TH.green : TH.red);
        if (r.ok) { nav.d = {}; sfx(p, "minecraft:entity.player.levelup", 0.8, 1.2); }
        return true;
    }
    if (act === "join" && !f)
    {
        var tf = facGet(c, Number(parts[2]));
        if (!tf) return true;
        if (tf.mb.length >= CFG.MAX_MEMBERS) { toast(nav, "Birlik dolu.", TH.red); return true; }
        if (tf.rq.indexOf(name) < 0) tf.rq.push(name);
        facPut(c, tf);
        tell(c, tf.ld, SS + "e" + name + SS + "f birli\u011fine kat\u0131lmak istiyor (Birlik sekmesi).");
        toast(nav, "Ba\u015fvuru g\u00f6nderildi.");
        return true;
    }
    if (!f) return true;
    var leader = isLeader(f, name), i;
    if (act === "leave" && !leader)
    {
        f.mb = f.mb.filter(function (m) { return lc(m) !== lc(name); });
        facPut(c, f);
        setFacOf(c, name, 0);
        tellFaction(c, f, SS + "e" + name + " birlikten ayr\u0131ld\u0131.");
        hist(c, "\u00fcye", name + ", " + f.n + " birli\u011finden ayr\u0131ld\u0131.");
        toast(nav, "Birlikten ayr\u0131ld\u0131n.");
        return true;
    }
    if (act === "disband" && leader) { nav.d.cf = "disband"; return true; }
    if (act === "disbandNo") { nav.d.cf = ""; return true; }
    if (act === "disbandYes" && leader)
    {
```
