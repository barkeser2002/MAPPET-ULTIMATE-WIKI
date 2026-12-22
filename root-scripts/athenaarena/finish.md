# athenaarena.js — finish() (satır 558)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// Maci bitirir. wside: "a" | "b" | "" (hukumsuz)
function finish(c, B, wside, why)
{
    var st = S(c);
    var ids = [B.a.uid, B.b.uid];
    var i;

    B.st = "done";
    B.win = wside;
    B.why = why;
    B.v++;

    if (wside)
    {
        B.res = settle(c, st, B, wside);

        var W = B[wside], L = B[other(wside)];

        blog(B, W.cn + " ma\u00e7\u0131 kazand\u0131! (" + why + ")", "g");

        if (B.res.rated)
        {
            blog(B, "Reyting: " + W.cn + " +" + B.res.d + " (" + B.res.rw + ")  \u2022  " + L.cn + " -" + B.res.d + " (" + B.res.rl + ")", "y");
            blog(B, "RP puan\u0131: " + W.cn + " +" + B.res.pw + "  \u2022  " + L.cn + " +" + B.res.pl, "y");

            if (B.res.war) blog(B, "Cephe skoru: " + B.res.war, "r");
        }
        else if (B.mode !== "fr") blog(B, "Bu ma\u00e7 puan vermedi (g\u00fcnl\u00fck e\u015fle\u015fme limiti).", "w");

        for (i = 0; i < 2; i++)
        {
            var side = i === 0 ? "a" : "b";
            var me = B[side], op = B[other(side)];

            pushHistory(st, me.uid, {id: B.id, op: op.cn, w: side === wside ? 1 : 0, rd: B.rd, m: B.mode, t: nowMs(), d: B.res.rated ? (side === wside ? B.res.d : -B.res.d) : 0, y: why});
        }
    }
    else
    {
        blog(B, "Ma\u00e7 h\u00fck\u00fcms\u00fcz say\u0131ld\u0131 (" + why + ").", "w");
    }

    jset(st, NS + "b." + B.id, B);

    for (i = 0; i < 2; i++)
    {
        var pl = onlinePlayer(c, ids[i]);

        if (pl)
        {
            var won = wside && B[wside].uid === ids[i];

            titleTo(pl, wside ? (won ? "ZAFER!" : "YEN\u0130LG\u0130") : "Ma\u00e7 \u0130ptal", clip(why, 40));
            sfx(pl, won ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 1.0);
        }

        bump(ids[i]);
    }
}
```
