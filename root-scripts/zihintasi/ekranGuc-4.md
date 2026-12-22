# zihintasi.js — ekranGuc() (satır 1359)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](ekranGuc-3.md)

```javascript
    // ---- eylem sat\u0131r\u0131
    var izin = kullanabilirMi(p);

    S.button("go:use", sel.ikon + " " + sel.ad.toUpperCase() + " (" + sel.maliyet + ")", 192, 278, 176, 24, "primary", sel.tip, !izin);
    S.button("go:rel", "B\u0131rak", 374, 278, 46, 24, "secondary", "T\u00fcm etkileri b\u0131rak");
    S.button("go:next", "\u25b6", 426, 278, 44, 24, "ghost", "Sonraki g\u00fc\u00e7");
    S.text("Se\u00e7ili: " + SS + "e" + sel.ad, 192, 308, TH.dim, 0);
}
```
