# athenaarena.js — page_arena() (satır 1500)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_arena.md)

```javascript
    var chs = challengesAll(st, X.now);
    var shown = 0;

    for (i = 0; i < chs.length; i++)
    {
        var ch = chs[i];
        var m = MODES[ch.mode];

        if (ch.to.uid === X.uid)
        {
            if (!shown) head(col, "Meydan Okumalar");

            shown++;

            entry(col, {
                t1: ch.from.n + " sana meydan okuyor!", c1: 0xffffff,
                t2: m.n + "  \u2022  " + m.d + "  \u2022  " + Math.max(0, CFG.challengeSeconds - Math.floor((X.now - ch.t) / 1000)) + " sn",
                c2: m.c, bg: C(0x66, 0x4a2a10),
                btn: [["Kabul", "ch.acc." + ch.id, BTN.ok, 50], ["Red", "ch.rej." + ch.id, BTN.bad, 40]]
            });
        }
        else if (ch.from.uid === X.uid)
        {
            if (!shown) head(col, "Meydan Okumalar");

            shown++;

            entry(col, {
                t1: ch.to.n + " yan\u0131t bekleniyor...", c1: 0xb0bec5,
                t2: m.n + "  \u2022  " + Math.max(0, CFG.challengeSeconds - Math.floor((X.now - ch.t) / 1000)) + " sn kald\u0131", c2: m.c,
                btn: [["\u0130ptal", "ch.cancel." + ch.id, BTN.neu, 44]]
            });
        }
    }

    gap(col, 2);

    var r = col.row(3);

    r.getCurrent().h(18);
    btn(r, "Meydan Oku", "go.chal", BTN.blue);
    btn(r, "RP Zar\u0131 At", "go.dice", BTN.gold);
    btn(r, "Rehber", "go.guide", BTN.neu);
}
```
