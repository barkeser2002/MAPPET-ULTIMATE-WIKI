# mask.js — act_mk() (satır 1159)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](act_mk-2.md)

```javascript
function act_mk(X, a)
{
    if (!X.forger) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = X.st;
    var inv = X.p.getInventory();

    if (a[1] === "clear") { X.v.slot = -1; X.v.sig = ""; return; }

    if (a[1] === "sel")
    {
        var sl = parseInt(a[2], 10);
        var ss = inv.getStack(sl);

        if (ss.isEmpty()) return res(false, "Bu slot bo\u015f.");

        X.v.slot = sl;
        X.v.sig = sig(ss);

        return;
    }

    if (X.v.slot < 0 || X.v.slot >= inv.size()) return res(false, "\u00d6nce bir e\u015fya se\u00e7melisin.");

    var s = inv.getStack(X.v.slot);

    if (s.isEmpty() || sig(s) !== X.v.sig)
    {
        X.v.slot = -1;
        X.v.sig = "";

        return res(false, "Se\u00e7ilen e\u015fya de\u011fi\u015fti, l\u00fctfen tekrar se\u00e7.");
    }

    if (a[1] === "unseal")
    {
        if (!isMask(s)) return res(false, "Bu e\u015fya m\u00fch\u00fcrl\u00fc de\u011fil.");

        var copy = s.copy();
        var d = copy.getData();

        d.remove(TAG);
        d.remove(TAG + "By");
        copy.setData(d);
        inv.setStack(X.v.slot, copy);

        if (isMask(inv.getStack(X.v.slot))) return res(false, "M\u00fch\u00fcr kald\u0131r\u0131lamad\u0131.");

        logAdd(st, "unseal", X.name, "", String(copy.getDisplayName()));
        X.v.slot = -1;
        X.v.sig = "";

        return res(true, "M\u00fch\u00fcr kald\u0131r\u0131ld\u0131: g\u00fc\u00e7 sona erdi (ad ve a\u00e7\u0131klama kal\u0131r).");
    }

    if (a[1] === "seal")
    {
        if (isMask(s)) return res(false, "Bu e\u015fya zaten m\u00fch\u00fcrl\u00fc.");

        var nm = trim(inp(X, "mname"));
```
