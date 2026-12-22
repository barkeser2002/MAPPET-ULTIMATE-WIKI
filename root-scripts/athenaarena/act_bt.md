# athenaarena.js — act_bt() (satır 2086)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_bt(X, a)
{
    var st = X.st;
    var act = a[1];

    if (act === "refresh") return;

    if (act === "exit")
    {
        X.v.pg = "arena";
        X.v.spec = 0;

        return;
    }

    var B = battleForView(X);

    if (!B) { X.v.pg = "arena"; return res(false, "Ma\u00e7 bulunamad\u0131."); }

    var side = sideOf(B, X.uid);

    if (act === "leave")
    {
        if (B.st === "live") return res(false, "Ma\u00e7 hen\u00fcz bitmedi.");

        if (side) st.reset(NS + "cur." + X.uid);

        X.v.pg = "arena";
        X.v.spec = 0;

        return;
    }

    if (side === "") return res(false, "\u0130zleyiciler hamle yapamaz.");
    if (B.st !== "live") return res(false, "Ma\u00e7 bitti.");

    if (act === "sur")
    {
        blog(B, B[side].cn + " teslim oldu.", "y");
        finish(X.c, B, other(side), B[side].cn + " teslim oldu");

        return;
    }

    if (act === "to")
    {
        if (!timeoutEligible(B, X.uid, X.now)) return res(false, "Zaman a\u015f\u0131m\u0131 hen\u00fcz ilan edilemez.");

        blog(B, B[other(side)].cn + " " + CFG.turnSeconds + " sn boyunca hamle yapmad\u0131.", "y");
        finish(X.c, B, side, "rakip zaman a\u015f\u0131m\u0131na u\u011frad\u0131");

        return;
    }

    if (B.turn !== side) return res(false, "S\u0131ra sende de\u011fil.");
    if (!contains(["atk", "pow", "def", "spc", "foc"], act)) return false;
    if (!canAct(B, side, act)) return res(false, act === "spc" && B[side].sp > 0 ? "\u00d6zel g\u00fc\u00e7 hen\u00fcz haz\u0131r de\u011fil." : "Yeterli enerjin yok.");

    var w = applyAction(B, side, act);

    if (w) finish(X.c, B, w, B[other(w)].cn + " yenildi");
    else
    {
        jset(st, NS + "b." + B.id, B);
        bump(B[other(side)].uid);
    }
}
```
