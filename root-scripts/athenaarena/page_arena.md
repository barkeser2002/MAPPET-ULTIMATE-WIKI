# athenaarena.js — page_arena() (satır 1500)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_arena-2.md)

```javascript
function page_arena(X, col)
{
    var st = X.st;
    var f = fighterOf(st, X.uid, X.name);
    var s = statsGet(st, X.uid, X.name);
    var i;

    head(col, "Arena  \u2022  " + f.cn);

    card(col, [
        ["Efsane: " + f.lg + "   \u2022   Seviye " + f.lv + "   \u2022   G\u00fc\u00e7 " + f.tier + "/5", 0xffc857],
        ["HP " + f.mhp + "  \u2022  Sald\u0131r\u0131 " + f.atk + "  \u2022  Savunma " + f.def + "  \u2022  H\u0131z " + f.spd, 0xb0bec5],
        ["Bu de\u011ferler efsane g\u00fcc\u00fcnden ve RP seviyenden hesaplan\u0131r.", 0x78909c]
    ]);

    var rk = rankedStats(st);
    var pos = 0;

    for (i = 0; i < rk.length; i++)
    {
        if (rk[i].n === X.name) pos = i + 1;
    }

    stats(col, [
        ["Reyting", s.r, 0xffc857],
        ["Galibiyet", s.w, 0x69f0ae],
        ["Yenilgi", s.l, 0xff8a80],
        ["Seri", s.st + " (" + s.bs + ")", 0xce93d8]
    ]);

    var dr = jget(st, NS + "dr." + X.uid, {d: "", p: 0});
    var used = dr.d === dayKey() ? dr.p : 0;

    line(col, (pos ? "S\u0131ralamadaki yerin: #" + pos + " / " + rk.length + "   \u2022   " : "") + "Bug\u00fcnk\u00fc Arena RP puan\u0131n: " + used + " / " + CFG.dailyRpCap, 0x90a4ae, 11);

    var B = curBattle(st, X.uid);

    if (B)
    {
        head(col, "Ma\u00e7\u0131n");

        entry(col, {
            t1: B.a.cn + "  vs  " + B.b.cn, c1: 0xffffff,
            t2: MODES[B.mode].n + "  \u2022  Raunt " + B.rd + "  \u2022  " + (B.st === "live" ? "devam ediyor" : "bitti"),
            r1: B.st === "live" ? "CANLI" : "B\u0130TT\u0130", rc: B.st === "live" ? 0xff5252 : 0x90a4ae, rw: 56,
            btn: [["Ma\u00e7a D\u00f6n", "go.battle", BTN.bad, 64]]
        });
    }
```
