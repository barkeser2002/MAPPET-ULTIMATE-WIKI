# athenaarena.js — page_live() (satır 1667)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_live(X, col)
{
    var bs = scan(X.st, NS + "b.");
    var live = [];
    var i;

    for (i = 0; i < bs.length; i++)
    {
        if (bs[i].st === "live") live.push(bs[i]);
    }

    head(col, "Canl\u0131 Ma\u00e7lar");

    if (live.length === 0)
    {
        line(col, "\u015eu anda devam eden ma\u00e7 yok.", 0x78909c);

        return;
    }

    live.sort(function (a, b) { return b.t0 - a.t0; });

    var rg = prange(X, "live", live.length, 5);

    for (i = rg.from; i < rg.to; i++)
    {
        var B = live[i];
        var mine = sideOf(B, X.uid) !== "";
        var btns = [[mine ? "Ma\u00e7a D\u00f6n" : "\u0130zle", "ls.watch." + B.id, mine ? BTN.bad : BTN.blue, 56]];

        if (X.staff) btns.push(["\u0130ptal", "ls.void." + B.id, BTN.neu, 40]);

        entry(col, {
            t1: B.a.cn + "  vs  " + B.b.cn, c1: 0xffffff,
            t2: MODES[B.mode].n + "  \u2022  Raunt " + B.rd + "  \u2022  HP " + B.a.hp + " - " + B.b.hp + "  \u2022  " + ago(B.t0), c2: MODES[B.mode].c,
            r1: "CANLI", rc: 0xff5252, rw: 46, btn: btns
        });
    }

    pager(col, "live", rg);
}
```
