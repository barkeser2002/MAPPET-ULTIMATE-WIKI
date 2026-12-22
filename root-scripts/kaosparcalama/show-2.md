# kaosparcalama.js — show() (satır 1425)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](show.md)

```javascript
    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranBuyu(S, c, p, st, ayar, l, now);

    p.openUI(S.ui);
}
```
