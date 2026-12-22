# guas.js — GUC_UYGULAMA (satır 123)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](GUC_UYGULAMA-5.md)

```javascript
    // 14 - Gunes Enerjisi (yenilenme + doygunluk)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 10 2 1 true");
            p.executeCommand("effect @s 23 2 0 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 15 - Uzayda Hayatta Kalma (su alti nefes + ates direnci + doygunluk)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 13 2 0 true");
            p.executeCommand("effect @s 12 2 0 true");
            p.executeCommand("effect @s 23 2 0 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    }
];
```
