# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 7/17 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
    drawSel(new Pen(S.layer("sel")), nav);
    var pan = new Pen(S.layer("pan"));
    drawPanel(pan, c, p, nav, facs, map);
    drawActions(pan, acts);
    drawChips(pan, c, p, nav, acts);
    drawStrip(new Pen(S.layer("strip")), c, p, nav);
    // tıklama bölgeleri (sabit): 96 karo, 4 eylem, 3 oran
    var tiles = MD().tiles;
    for (i = 0; i < tiles.length; i++)
    {
        var e = map[i], tip = tiles[i].n + " \u2022 " + TERRAIN[tiles[i].t].name;
        if (e && facs[e.o]) tip += " \u2022 " + facs[e.o].n;
        S.click("tile:" + i, tx(i), ty(i), TS, TS, tip);
    }
    for (i = 0; i < 4; i++) S.click("a:" + i, PX, ACT_Y + i * 20, PW2, 18);
    var cw = Math.floor((PW2 - 8) / 3);
    for (i = 0; i < 3; i++) S.click("f:" + [50, 75, 100][i], PX + i * (cw + 4), ACT_Y + 4 * 20 - 2, cw, 16);
    S.key(203, "k:left", "Sol");
    S.key(205, "k:right", "Sa\u011f");
    S.key(200, "k:up", "Yukar\u0131");
    S.key(208, "k:down", "A\u015fa\u011f\u0131");
    S.key(30, "k:left", "Sol");
    S.key(32, "k:right", "Sa\u011f");
    S.key(17, "k:up", "Yukar\u0131");
    S.key(31, "k:down", "A\u015fa\u011f\u0131");
};
// ---------------------------------------------------------------------
//  SEKMELER: Birlik, Diplomasi, Savaşlar, Tarih, Yönetim
// ---------------------------------------------------------------------
var LX = 10, LW = 244;          // sol sütun
var RX = 264, RW = 246;         // sağ sütun
// ---------------------------------------------------------------------
//  BİRLİK
// ---------------------------------------------------------------------
SCREENS.faction = function (S, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name);
    if (f) memberView(S, c, p, nav, f);
```
