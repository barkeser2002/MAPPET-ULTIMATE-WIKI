# athenaarena.js — act_dc() (satır 2180)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_dc(X, a)
{
    var key = NS + "dt." + X.uid;
    var last = gnum(key);

    if (X.now - last < 1500) return res(false, "\u00c7ok h\u0131zl\u0131! Biraz bekle.");

    mappet.set(key, X.now);

    var attr = flt(X, "dattr", "str");
    var rad = parseInt(flt(X, "drad", "30"), 10);
    var dc = clamp(Math.round(Number(X.v["in"].n_ddc || 0)), 0, 30);
    var ex = clamp(Math.round(Number(X.v["in"].n_dx || 0)), -5, 5);
    var note = trim(inp(X, "dnote"));
    var r = rollDice(X.c, X.p, attr, dc, ex, note, rad);

    r.attr = attr;
    X.v.last = r;
    clearIn(X, ["dnote"]);

    return res(true, ATTRN[attr] + ": zar " + r.roll + " \u2192 " + r.total + (r.text ? "  (" + r.text + ")" : ""));
}
```
