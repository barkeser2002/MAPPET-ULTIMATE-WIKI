# athenaarena.js — page_guide() (satır 1876)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_guide.md)

```javascript
        ["RP Zar\u0131", "Sava\u015f d\u0131\u015f\u0131nda da (t\u0131rmanma, ikna, ka\u00e7\u0131\u015f...) bir \u00f6zellik se\u00e7ip zar atabilirsin. Sonu\u00e7 yak\u0131ndaki oyunculara duyurulur, personel denetim g\u00fcnl\u00fc\u011f\u00fcnden g\u00f6rebilir."]
    ];

    head(col, "Arena Rehberi");

    for (var i = 0; i < sections.length; i++)
    {
        line(col, sections[i][0], 0xffc857, 13);
        textBlock(col, sections[i][1], 0xcfd8dc);
        gap(col, 2);
    }
}
```
