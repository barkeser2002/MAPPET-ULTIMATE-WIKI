# amasyalienerjiisini.js — show() (satır 1262)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](show.md)

```javascript
    g.rect(0, H - 20, W, 20, 0x060d16);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt2 = nav.toast;

    if (tt2 && now - tt2.ts < 8000) g.text(tt2.t, 12, H - 14, tt2.c === undefined ? TH.green : tt2.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, st, ayar);
    else if (nav.tab === "guide") ekranRehber(S, st);
    else ekranKontrol(S, c, p, st, ayar, mk, enerji, ks, kalanSk, tt);

    p.openUI(S.ui);
}
```
