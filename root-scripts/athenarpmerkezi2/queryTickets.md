# athenarpmerkezi2.js — queryTickets() (satır 855)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// filt: { by, types (dizi), fq, search, sort, me }
function queryTickets(all, filt)
{
    var out = [];
    var q = lower(filt.search || "");

    for (var i = 0; i < all.length; i++)
    {
        var t = all[i];

        if (filt.by && !isCreator(filt.by, t)) continue;
        if (filt.types && filt.types.indexOf(t.ty) < 0) continue;

        var fq = filt.fq || "act";

        if (fq === "act" && !activeSt(t.st)) continue;
        if (fq === "open" && t.st !== "open") continue;
        if (fq === "wait" && t.st !== "wait") continue;
        if (fq === "closed" && activeSt(t.st)) continue;
        if (fq === "mine" && (isClosedT(t) || lower(t.as) !== lower(filt.me || ""))) continue;

        if (q.length > 0)
        {
            var hay = lower("#" + t.id + " " + ticketTitle(t) + " " + t.by + " " + t.as);

            if (hay.indexOf(q) < 0) continue;
        }

        out.push(t);
    }

    var sort = filt.sort || "prio";

    if (sort === "prio")
    {
        out.sort(function (a, b)
        {
            var d = PRIO_INFO[b.pr].w - PRIO_INFO[a.pr].w;

            return d !== 0 ? d : a.c - b.c;
        });
    }
    else if (sort === "old") out.sort(function (a, b) { return a.c - b.c; });
    else out.sort(function (a, b) { return b.u - a.u; });

    return out;
}
```
