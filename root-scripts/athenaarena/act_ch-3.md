# athenaarena.js — act_ch() (satır 1973)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](act_ch-2.md)

```javascript
        if (rated)
        {
            var pr = jget(st, pairKey(ch.from.uid, ch.to.uid), {d: "", n: 0});

            if (pr.d === dayKey() && pr.n >= CFG.pairDailyCap) rated = false;
        }

        if (ch.mode === "war")
        {
            var wa = fighterOf(st, ch.from.uid, ch.from.n), wb = fighterOf(st, ch.to.uid, ch.to.n);

            if (!warRel(st, wa.fac, wb.fac)) return res(false, "Birlikleriniz art\u0131k sava\u015fta de\u011fil.");
        }

        var B = newBattle(st, ch, ch.mode, rated);

        if (ch.mode !== "fr" && !rated) blog(B, "G\u00fcnl\u00fck e\u015fle\u015fme limiti dolu: bu ma\u00e7 puan vermeyecek.", "w");

        jset(st, NS + "b." + B.id, B);
        st.setNumber(NS + "cur." + ch.from.uid, B.id);
        st.setNumber(NS + "cur." + ch.to.uid, B.id);
        st.reset(NS + "c." + ch.id);

        // meydan okuyanin ekranini savas ekranina al
        var fv = getView(ch.from.n);

        fv.pg = "battle";
        fv.spec = 0;
        setView(ch.from.n, fv);

        athNotify(X.c, ch.from.uid, X.name + " meydan okuman\u0131 kabul etti! D\u00fcello ba\u015fl\u0131yor.", "green");
        bump(ch.from.uid);

        X.v.pg = "battle";
        X.v.spec = 0;

        return;
    }
}
```
