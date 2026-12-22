# evren.js — disbandFaction() (satır 604)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function disbandFaction(c, f, byName)
{
    var map = mapState(c), k;

    for (k in map) if (map.hasOwnProperty(k) && map[k].o === f.id) delete map[k];

    mapPut(c, map);

    for (var i = 0; i < f.mb.length; i++)
    {
        setFacOf(c, f.mb[i], 0);
        tell(c, f.mb[i], f.n + " birli\u011fi da\u011f\u0131t\u0131ld\u0131.");
    }

    var idx = facIdx(c), out = [];

    for (i = 0; i < idx.length; i++) if (idx[i] !== f.id) out.push(idx[i]);

    dset(c, "ev.f.idx", out);
    ddel(c, "ev.f." + f.id);

    // ilişkiler, teklifler ve savaşlar temizlenir
    var rel = dget(c, "ev.rel", {}), key;

    for (key in rel) if (rel.hasOwnProperty(key) && (key.split("-")[0] === String(f.id) || key.split("-")[1] === String(f.id))) delete rel[key];

    dset(c, "ev.rel", rel);

    var pr = dget(c, "ev.prop", []), np = [];

    for (i = 0; i < pr.length; i++) if (pr[i].from !== f.id && pr[i].to !== f.id) np.push(pr[i]);

    dset(c, "ev.prop", np);
    hist(c, "da\u011f\u0131l", f.n + " birli\u011fi da\u011f\u0131t\u0131ld\u0131" + (byName ? " (" + byName + ")" : "") + ".");
}
```
