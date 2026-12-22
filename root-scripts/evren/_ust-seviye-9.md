# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 9/17 · [önceki](_ust-seviye-8.md) · [sonraki](_ust-seviye-10.md)

```javascript
        disbandFaction(c, f, name);
        nav.d = {};
        toast(nav, "Birlik da\u011f\u0131t\u0131ld\u0131.", TH.orange);
        return true;
    }
    var who = parts.slice(2).join(":");
    if (act === "accept" && leader)
    {
        if (f.mb.length >= CFG.MAX_MEMBERS) { toast(nav, "Birlik dolu.", TH.red); return true; }
        f.rq = f.rq.filter(function (m) { return lc(m) !== lc(who); });
        if (!facOf(c, who))
        {
            f.mb.push(who);
            setFacOf(c, who, f.id);
            tell(c, who, SS + "a" + f.n + " birli\u011fine kabul edildin!");
            hist(c, "\u00fcye", who + ", " + f.n + " birli\u011fine kat\u0131ld\u0131.");
            toast(nav, who + " kabul edildi.");
        }
        else toast(nav, who + " ba\u015fka bir birlikte.", TH.orange);
        facPut(c, f);
        return true;
    }
    if (act === "deny" && leader)
    {
        f.rq = f.rq.filter(function (m) { return lc(m) !== lc(who); });
        facPut(c, f);
        tell(c, who, SS + "c" + f.n + " ba\u015fvurunu reddetti.");
        return true;
    }
    if (act === "kick" && leader && lc(who) !== lc(f.ld))
    {
        f.mb = f.mb.filter(function (m) { return lc(m) !== lc(who); });
        facPut(c, f);
        setFacOf(c, who, 0);
        tell(c, who, SS + "c" + f.n + " birli\u011finden at\u0131ld\u0131n.");
        hist(c, "\u00fcye", who + ", " + f.n + " birli\u011finden at\u0131ld\u0131.");
        toast(nav, who + " at\u0131ld\u0131.");
        return true;
    }
    return true;
};
// ---------------------------------------------------------------------
//  DİPLOMASİ
// ---------------------------------------------------------------------
```
