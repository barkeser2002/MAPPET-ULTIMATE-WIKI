# soldierboy.js — ekranSuper() (satır 1752)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranSuper.md)

```javascript
    if (log.length === 0) S.text("Kay\u0131t yok.", 383, 170, TH.faint, 0.5);

    for (i = 0; i < Math.min(8, log.length); i++)
    {
        var yy = 86 + i * 28;

        S.rect(304, yy, 158, 25, TH.card);
        S.text(trunc(log[i].n, 14), 310, yy + 4, TH.text, 0);
        S.text(fmtTarih(log[i].ts) + " \u2022 " + trunc(log[i].by, 8), 310, yy + 15, TH.faint, 0);
    }

    S.text(yon ? "Y\u00f6netici: i\u015faretleyebilir/geri verebilirsin" : "Sadece y\u00f6neticiler de\u011fi\u015ftirebilir", 383, 308, TH.faint, 0.5);
}
```
