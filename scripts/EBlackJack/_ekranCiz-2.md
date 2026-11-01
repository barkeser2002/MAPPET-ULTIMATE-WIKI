# EBlackJack.js — _ekranCiz() (satır 85)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ekranCiz.md)

```javascript
    g.rect(12, 212, 6, 14, _BLUE);
    g.text("SEN", 28, 214, _TEXT, 0.0, 0.0);
    g.rect(380, 212, 60, 14, _PANEL);
    g.text("Puan: " + _elPuani(oyuncuEl), 440, 214, _GOLD, 1.0, 0.0);

    // oyuncu kartları
    for (var i = 0; i < oyuncuEl.length; i++)
        _kartCiz(g, oyuncuEl[i], 15 + i * 50, 234, false);

    // bahis seçimi
    if (durum === "bahis")
    {
        g.rect(10, 310, 440, 60, _PANEL2);
        g.rect(10, 310, 440, 2, _LINE);
        g.text("Bahis Sec:", 230, 318, _TEXT, 0.5, 0.0);
        g.rect(15, 330, 70, 28, _PANEL);   g.text("$10",  50, 339, _GOLD, 0.5, 0.0);
        g.rect(92, 330, 70, 28, _PANEL);   g.text("$25",  127, 339, _GOLD, 0.5, 0.0);
        g.rect(169, 330, 70, 28, _PANEL);  g.text("$50",  204, 339, _GOLD, 0.5, 0.0);
        g.rect(246, 330, 70, 28, _PANEL);  g.text("$100", 281, 339, _GOLD, 0.5, 0.0);
        g.rect(323, 330, 70, 28, _PANEL);  g.text("Tumu", 358, 339, _GOLD, 0.5, 0.0);
        g.rect(400, 330, 50, 28, 0xff1a3a1a); g.text("DEAL", 425, 339, _GREEN, 0.5, 0.0);
    }
}
```
