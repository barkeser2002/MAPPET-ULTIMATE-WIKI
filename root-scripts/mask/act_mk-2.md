# mask.js — act_mk() (satır 1159)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](act_mk.md)

```javascript
        if (nm.length < 2) nm = "Grand Master'\u0131n Maskesi";

        var sealed = sealStack(st, s, mappet.style("dark_purple", "bold") + nm, X.name, flt(X, "fg", "1") === "1", flt(X, "fu", "1") === "1");

        if (!isMask(sealed)) return res(false, "M\u00fch\u00fcr uygulanamad\u0131 (bu e\u015fyan\u0131n verisi de\u011fi\u015ftirilemiyor).");

        if (s.getCount() > 1)
        {
            var rest = s.copy();

            rest.setCount(s.getCount() - 1);
            inv.setStack(X.v.slot, rest);
            X.p.giveItem(sealed, true, true);
        }
        else
        {
            inv.setStack(X.v.slot, sealed);

            if (!isMask(inv.getStack(X.v.slot))) return res(false, "E\u015fya envantere yerle\u015ftirilemedi.");
        }

        logAdd(st, "seal", X.name, "", nm);
        X.v.slot = -1;
        X.v.sig = "";

        return res(true, "E\u015fya m\u00fch\u00fcrlendi! Kafana takan Grand Master'dan gizlenir.");
    }
}
```
