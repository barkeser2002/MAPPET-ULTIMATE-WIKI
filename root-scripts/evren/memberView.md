# evren.js — memberView() (satır 1861)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](memberView-2.md)

```javascript
function memberView(S, c, p, nav, f)
{
    var name = String(p.getName());
    var map = mapState(c);

    accrue(c, f, map);

    var leader = isLeader(f, name), i;
    var provs = provCount(f, map), troops = troopsOf(f, map), inc = incomeOf(f, map);

    // --- sol: birlik kartı
    S.card(LX, CY + 2, LW, 222, f.col);
    S.grad(LX + 1, CY + 3, LW - 2, 44, mix(f.col, 0x000000, 0.55), TH.card, 0xff);
    S.text(f.em, LX + 22, CY + 16, f.col, 0.5);
    S.text(SS + "l" + f.n, LX + 38, CY + 12, 0xffffff);
    S.text(leader ? "Birlik Lideri" : "\u00dcye", LX + 38, CY + 26, f.col);

    var rows = [
        ["Lider", f.ld, TH.text],
        ["\u00dcye say\u0131s\u0131", f.mb.length + " / " + CFG.MAX_MEMBERS, TH.text],
        ["Hazine", Math.floor(f.gp) + " GP", TH.gold],
        ["Gelir", "+" + inc + " GP / sa", TH.green],
        ["B\u00f6lge", String(provs), TH.text],
        ["Toplam asker", String(troops), TH.orange],
        ["Kurulu\u015f", fmtDate(f.ts), TH.dim]
    ];

    for (i = 0; i < rows.length; i++)
    {
        S.text(rows[i][0], LX + 14, CY + 56 + i * 14, TH.dim);
        S.text(rows[i][1], LX + LW - 14, CY + 56 + i * 14, rows[i][2], 1);
    }

    // güç sıralaması
    var all = facList(c);

    all.sort(function (a, b) { return powerOf(b, map) - powerOf(a, map); });

    var rank = 1;

    for (i = 0; i < all.length; i++) if (all[i].id === f.id) rank = i + 1;

    S.text("G\u00fc\u00e7 s\u0131ras\u0131: " + SS + "e#" + rank + SS + "7 / " + all.length, LX + 14, CY + 158, TH.dim);
    S.bar(LX + 14, CY + 170, LW - 28, 8, powerOf(f, map) / Math.max(1, powerOf(all[0], map)), f.col);
```
