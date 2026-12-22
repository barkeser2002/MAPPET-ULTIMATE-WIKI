# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 14/14 · [önceki](sahneleriKur-13.md)

```javascript
            E(350, function (S, c) { baslik(S, c, "§e§lYENİ SEZON", "§7Küllerin Arasından", 15, 60, 25); sesH(S, c, "item.totem.use", 1, 1.0); })
        ],
        her: function (S, c, t, w) {
            if (t > 230) muzikKutusu(S, c, t, 14, false);
        }
    });

    for (var i = 0; i < sc.length; i++) {
        var n = 0;
        for (var j = 0; j < sc[i].shots.length; j++) n += sc[i].shots[j].N;
        sc[i].N = n;
    }
    return sc;
}
```
