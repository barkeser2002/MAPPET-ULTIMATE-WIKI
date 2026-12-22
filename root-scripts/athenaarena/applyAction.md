# athenaarena.js — applyAction() (satır 380)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hamleyi uygular; mac bittiyse kazanan tarafi dondurur
function applyAction(B, side, act)
{
    var F = B[side];

    if (act === "atk" || act === "pow" || act === "spc") attack(B, side, act);
    else if (act === "def")
    {
        F.df = 1;
        F.en = Math.min(100, F.en + 20);
        blog(B, F.cn + " savunmaya ge\u00e7ti (+20 enerji, savunma artar).", "b");
    }
    else if (act === "foc")
    {
        F.fo = 1;
        F.en = Math.min(100, F.en + 30);
        blog(B, F.cn + " odakland\u0131 (+30 enerji, sonraki sald\u0131r\u0131 g\u00fc\u00e7lenir).", "b");
    }

    if (B[other(side)].hp <= 0) return side;

    B.turn = other(side);
    startTurn(B, B.turn);

    if (B.turn === B.first)
    {
        B.rd++;
        blog(B, "\u2014 Raunt " + B.rd + " \u2014", "w");
    }

    B.v++;
    B.tl = nowMs();

    return "";
}
```
