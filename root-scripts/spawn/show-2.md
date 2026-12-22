# spawn.js — show() (satır 1322)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](show.md)

```javascript
    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, st, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranGuc(S, c, p, st, ayar, acik, now);

    p.openUI(S.ui);
}
```
