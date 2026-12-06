# codemanbilgisayar.js — cizBilgi() (satır 3179)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizBilgi.md)

```javascript
        A.tk(ist[k][1], kx + kw / 2, cy + 5, kw - 4, t.yazi, 0.5);
        A.t(ist[k][0], kx + kw / 2, cy + 16, t.soluk, 0.5);
    }
    cy += 36;
    A.t("PERFORMANS", x + 8, cy, t.vurgu2, 0); cy += 12;
    var pf = st.perf || {};
    var pl = [["Son cizim", (pf.ms || 0) + " ms"], ["Gonderilen grafik", String(pf.n || 0)], ["Katmanlar", pf.k || "-"], ["Panel", L.W + "x" + L.H]];
    for (var q = 0; q < pl.length && cy + 10 < y0 + H; q++) {
        A.t(pl[q][0], x + 8, cy, t.soluk, 0);
        A.t(pl[q][1], x + w - 8, cy, t.yazi, 1);
        cy += 11;
    }
}
```
