# soldierboy.js — show() (satır 1624)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](show.md)

```javascript
    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "sup") ekranSuper(S, c, p, now);
    else if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranReaktor(S, c, p, st, ayar, kuy, sd, now);

    p.openUI(S.ui);
}
```
