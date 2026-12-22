# athenaarena.js — render() (satır 1050)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](render-2.md)

```javascript
// ---------------------------------------------------------------- ana cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;

    v.on = true;
    v.seenEv = gnum(NS + "ev." + X.uid);

    if (v.pg === "battle")
    {
        var B = battleForView(X);

        if (B)
        {
            v.seenV = B.v;
            v.seenTO = timeoutEligible(B, X.uid, X.now);
            renderBattle(c, p, X, B);

            return;
        }

        v.pg = "arena";
        v.spec = 0;
    }

    if (!pageVisible(X, v.pg)) v.pg = "arena";

    var PW = 540, PH = 312;
    var ui = mappet.createUI(c, "handler").background();
    var s = statsGet(X.st, X.uid, X.name);
    var incoming = 0;
    var chs = challengesAll(X.st, X.now);
    var i;

    for (i = 0; i < chs.length; i++)
    {
        if (chs[i].to.uid === X.uid) incoming++;
    }

    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
```
