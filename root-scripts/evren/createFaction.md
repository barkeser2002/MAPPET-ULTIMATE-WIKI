# evren.js — createFaction() (satır 570)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function createFaction(c, name, fname, colorIdx, emblemIdx)
{
    fname = clean(fname, 16);

    if (facOf(c, name)) return res(false, "Zaten bir birli\u011fin var.");
    if (fname.length < 3) return res(false, "Birlik ad\u0131 en az 3 karakter olmal\u0131.");

    var list = facList(c), i;

    if (list.length >= CFG.MAX_FACTIONS) return res(false, "Birlik s\u0131n\u0131r\u0131na ula\u015f\u0131ld\u0131.");

    for (i = 0; i < list.length; i++)
    {
        if (lc(list[i].n) === lc(fname)) return res(false, "Bu isimde bir birlik var.");
        if (list[i].col === COLORS[colorIdx]) return res(false, "Bu renk ba\u015fka bir birlikte.");
    }

    var f = {
        id: nextId(c, "fac"), n: fname, col: COLORS[colorIdx], em: EMBLEMS[emblemIdx],
        ld: String(name), mb: [String(name)], rq: [], gp: CFG.START_GP, t: now(), ts: now(), cl: 0
    };

    facPut(c, f);

    var idx = facIdx(c);

    idx.push(f.id);
    dset(c, "ev.f.idx", idx);
    setFacOf(c, name, f.id);
    hist(c, "kur", fname + " birli\u011fi " + name + " taraf\u0131ndan kuruldu.");

    return res(true, fname + " birli\u011fi kuruldu!");
}
```
