# mask.js — page_forge() (satır 970)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_forge.md)

```javascript
    if (X.v["in"].mname === undefined) X.v["in"].mname = "Grand Master'\u0131n Maskesi";

    input(right, X, "mname", "M\u00fch\u00fcrl\u00fc e\u015fyan\u0131n ad\u0131", 40);
    chips(right, X, "fg", [["1", "Par\u0131lt\u0131: A\u00e7\u0131k"], ["0", "Par\u0131lt\u0131: Kapal\u0131"]], flt(X, "fg", "1"));
    chips(right, X, "fu", [["1", "K\u0131r\u0131lmaz: Evet"], ["0", "K\u0131r\u0131lmaz: Hay\u0131r"]], flt(X, "fu", "1"));

    var br = right.row(4);

    br.getCurrent().h(22);
    br.button("M\u00fch\u00fcrle").id("mk.seal").h(22).background(0x7b2fd6).enabled(picked !== null && !sealed);
    br.button("M\u00fchr\u00fc Kald\u0131r").id("mk.unseal").h(22).background(0x8e2f2f).enabled(sealed);
    br.button("Temizle").id("mk.clear").w(60).h(22).background(BTN.neu);

    var have = sealedInInventory(X.p);

    head(col, "Envanterimdeki M\u00fch\u00fcrl\u00fc E\u015fyalar (" + have.length + ")");

    if (have.length === 0) line(col, "Envanterinde m\u00fch\u00fcrl\u00fc e\u015fya yok.", 0x78909c);

    for (i = 0; i < Math.min(5, have.length); i++)
    {
        entry(col, {
            item: have[i].s, t1: String(have[i].s.getDisplayName()), c1: 0xce93d8,
            t2: "Slot " + have[i].slot + (have[i].slot === 39 ? "  \u2022  kafanda" : "") + "  \u2022  M\u00fch\u00fcrleyen: " + (have[i].s.getData().has(TAG + "By") ? have[i].s.getData().getString(TAG + "By") : "?"),
            btn: [["Se\u00e7", "mk.sel." + have[i].slot, BTN.blue, 40]]
        });
    }
}
```
