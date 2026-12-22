# athenaarena.js — page_chal() (satır 1594)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_chal-2.md)

```javascript
function page_chal(X, col)
{
    var st = X.st;
    var me = fighterOf(st, X.uid, X.name);

    head(col, "Meydan Okuma");

    for (var k in MODES) line(col, MODES[k].n + ": " + MODES[k].d, MODES[k].c, 11);

    gap(col, 2);

    if (liveBattle(st, X.uid))
    {
        line(col, "Zaten devam eden bir ma\u00e7\u0131n var. \u00d6nce onu bitirmelisin.", 0xffab91);

        return;
    }

    var online = X.c.getServer().getAllPlayers();
    var chs = challengesAll(st, X.now);
    var rows = [];
    var i, j;

    for (i = 0; i < online.size(); i++)
    {
        var pl = online.get(i);
        var uid = String(pl.getUniqueId());

        if (uid === X.uid) continue;

        var f = fighterOf(st, uid, String(pl.getName()));
        var s = statsGet(st, uid, String(pl.getName()));
        var busy = !!liveBattle(st, uid);

        for (j = 0; j < chs.length; j++)
        {
            if (chs[j].from.uid === uid || chs[j].to.uid === uid) busy = true;
        }

        rows.push({uid: uid, n: String(pl.getName()), f: f, s: s, busy: busy, war: warRel(st, me.fac, f.fac)});
    }

    if (rows.length === 0)
    {
        line(col, "\u00c7evrimi\u00e7i ba\u015fka oyuncu yok.", 0x78909c);

        return;
    }

    rows.sort(function (a, b) { return b.s.r - a.s.r; });

    var rg = prange(X, "chal", rows.length, 5);

    for (i = rg.from; i < rg.to; i++)
    {
        var o = rows[i];
```
