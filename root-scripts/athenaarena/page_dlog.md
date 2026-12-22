# athenaarena.js — page_dlog() (satır 1898)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_dlog-2.md)

```javascript
function page_dlog(X, col)
{
    var log = jget(X.st, NS + "dl", []);
    var q = norm(inp(X, "dq"));
    var rows = [];
    var i;

    head(col, "Zar Denetim G\u00fcnl\u00fc\u011f\u00fc");

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("dq");
    r.textbox(inp(X, "dq")).id("in.dq").h(16).tooltip("Oyuncu ad\u0131na g\u00f6re filtrele").maxLength(24);
    btn(r, "Ara", "dl.search", BTN.blue, 40, 16);
    btn(r, "S\u0131f\u0131rla", "dl.clear", BTN.neu, 50, 16);

    for (i = 0; i < log.length; i++)
    {
        if (q.length === 0 || norm(log[i].n).indexOf(q) >= 0 || norm(log[i].cn).indexOf(q) >= 0) rows.push(log[i]);
    }

    if (q.length > 0 && rows.length > 0)
    {
        var sum = 0, n20 = 0, n1 = 0;

        for (i = 0; i < rows.length; i++)
        {
            sum += rows[i].r;

            if (rows[i].r === 20) n20++;
            if (rows[i].r === 1) n1++;
        }

        stats(col, [
            ["Zar say\u0131s\u0131", rows.length, 0xffc857],
            ["Ortalama", (Math.round(sum / rows.length * 10) / 10) + " (10.5)", 0x81d4fa],
            ["Kritik (20)", n20, 0xffd740],
            ["Iska (1)", n1, 0xff8a80]
        ]);
    }

    if (rows.length === 0)
    {
        line(col, "Kay\u0131t bulunamad\u0131.", 0x78909c);

        return;
    }

    var rg = prange(X, "dlog", rows.length, 6);

    for (i = rg.from; i < rg.to; i++)
    {
        var o = rows[i];
```
