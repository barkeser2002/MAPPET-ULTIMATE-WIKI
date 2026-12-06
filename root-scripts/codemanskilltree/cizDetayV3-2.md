# codemanskilltree.js — cizDetayV3() (satır 1056)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizDetayV3.md)

```javascript
            kutu(g, X + 6, y + 3, 3, 3, ok ? TEMA.yesil : TEMA.parlak);
            var et = (an.dal && an.dal !== n.dal ? DALLAR[an.dal].kisa + ": " : "") + an.ad;
            yaz(g, kirpMetin(et, ic - 8), X + 13, y, ok ? TEMA.soluk : TEMA.parlak);
            y += 10;
        }
    }

    var by = L.acBtn.y - 15, yeter = v.puan >= n.mal;
    kutu(g, X + 6, by, ic, 12, acik ? 0xff15281a : (yeter ? 0xff1f3a1c : 0xff3a1216));
    yaz(g, "MALIYET " + n.mal, X + 10, by + 2, TEMA.beyaz);
    yaz(g, "SENDE " + v.puan, X + W - 10, by + 2, yeter || acik ? TEMA.yesil : TEMA.parlak, 1);
}
```
