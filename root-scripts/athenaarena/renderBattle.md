# athenaarena.js — renderBattle() (satır 1216)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](renderBattle-2.md)

```javascript
function renderBattle(c, p, X, B)
{
    var PW = 540, PH = 312;
    var side = sideOf(B, X.uid);
    var ls = side || "a";
    var L = B[ls], R = B[other(ls)];
    var live = B.st === "live";
    var myTurn = live && side !== "" && B.turn === side;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
    var i;

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0d0a10));
    g.gradient(0, 0, PW, 30, C(0xff, 0x4a1a12), C(0xf6, 0x0d0a10));
    g.rect(0, 30, PW, 1, C(0xff, MODES[B.mode].c));
    g.rect(0, 0, 3, PH, C(0xff, MODES[B.mode].c));
    g.text("\u2694 ATHENA ARENA", 14, 11, 0xff7a4d);
    g.text(MODES[B.mode].n + " D\u00fcellosu" + (B.mode !== "fr" && !B.rated ? " (puans\u0131z)" : "") + "  \u2022  Raunt " + B.rd, 110, 11, MODES[B.mode].c);

    var status = !live ? "MA\u00c7 B\u0130TT\u0130" : (side === "" ? "\u0130ZLEY\u0130C\u0130" : (myTurn ? "SEN\u0130N SIRAN" : "RAK\u0130P D\u00dc\u015e\u00dcN\u00dcYOR"));

    g.text(status, PW - 14, 11, myTurn ? 0xffc857 : 0x90a4ae, 1, 0);

    drawFighter(g, L, 12, 38, live && B.turn === ls, side !== "");
    drawFighter(g, R, 288, 38, live && B.turn !== ls, false);
    g.text("VS", 270, 68, 0xffc857, 0.5, 0);
    g.text(live ? (B.turn === ls ? "\u25C0" : "\u25B6") : "\u2694", 270, 84, 0xffffff, 0.5, 0);

    // kayit alani
    g.rect(12, 124, 516, 104, C(0x90, 0x000000));
    g.rect(12, 124, 516, 1, C(0x40, 0xffffff));

    var from = Math.max(0, B.log.length - 8);
```
