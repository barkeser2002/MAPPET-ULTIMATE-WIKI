# evren.js — drawChrome() (satır 1119)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](drawChrome.md)

```javascript
    // alt çubuk
    g.rect(0, H - 20, W, 20, 0x0c1022);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 " + CFG.SERVER_NAME + "  \u2022  v" + VERSION, W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now() - tt.ts < 8000) g.text(tt.t, 10, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 10, H - 14, TH.faint, 0);
}
```
