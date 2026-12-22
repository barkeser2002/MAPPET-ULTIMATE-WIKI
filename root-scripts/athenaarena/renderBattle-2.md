# athenaarena.js — renderBattle() (satır 1216)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](renderBattle.md) · [sonraki](renderBattle-3.md)

```javascript
    for (i = from; i < B.log.length; i++)
    {
        g.text(clip(B.log[i].m, 92), 18, 129 + (i - from) * 12, LOGC[B.log[i].c] || 0xcfd8dc);
    }

    if (!live)
    {
        var banner = B.win === "" ? "MA\u00c7 H\u00dcK\u00dcMS\u00dcZ" : (side === "" ? B[B.win].cn + " KAZANDI" : (B.win === side ? "ZAFER!" : "YEN\u0130LG\u0130"));
        var bc = B.win === "" ? 0x90a4ae : (side === "" || B.win === side ? 0x69f0ae : 0xff8a80);

        g.rect(150, 156, 240, 28, C(0xdd, 0x000000));
        g.rect(150, 156, 240, 2, C(0xff, bc));
        g.rect(150, 182, 240, 2, C(0xff, bc));
        g.text(banner, 270, 164, bc, 0.5, 0);
    }

    // aksiyon butonlari
    if (live && side !== "")
    {
        var F = B[side];
        var row = ui.row(3);

        row.getCurrent().rx(0.5).ry(0.5, 234 - PH / 2).wh(PW - 24, 24).anchor(0.5, 0);

        var acts = [
            ["atk", "Sald\u0131r", 0xb23a2b, true],
            ["pow", "G\u00fc\u00e7l\u00fc (25)", 0xc2751b, canAct(B, side, "pow")],
            ["def", "Savun (+20)", 0x2b6cb2, true],
            ["spc", F.sp > 0 ? "\u00d6zel (" + F.sp + " tur)" : "\u00d6zel (40)", 0x7b3fb8, canAct(B, side, "spc")],
            ["foc", "Odaklan (+30)", 0x1f8a8a, true],
            ["sur", "Teslim Ol", 0x444b55, true]
        ];

        for (i = 0; i < acts.length; i++)
        {
            var on = myTurn && acts[i][3] || (acts[i][0] === "sur");

            row.button(acts[i][1]).id("bt." + acts[i][0]).h(24).background(on ? acts[i][2] : 0x2a2a33).enabled(on);
        }
    }

    var row2 = ui.row(3);
```
