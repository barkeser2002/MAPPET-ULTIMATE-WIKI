# codemanskilltree.js — gorunum() (satır 732)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](gorunum.md)

```javascript
        var cx = X + TW / 2, cy = Y + TH / 2, Rr = Math.min(TW, TH) / 2 - 8;
        var ds = sinir(Math.floor(Rr * 0.074) - 1, 3, 7);
        koy("kok", cx, cy, ds + 2);
        for (var b = 0; b < SIRA.length; b++) {
            var aci = (-90 + b * 60) * Math.PI / 180;
            for (var k = 1; k <= 9; k++) {
                var r = Rr * (0.17 + 0.074 * (k - 1));
                koy(SIRA[b] + k, cx + Math.cos(aci) * r, cy + Math.sin(aci) * r, ds);
            }
        }
        var ust = [["u1", -60, 0.86], ["u2", 60, 0.86], ["u3", 180, 0.86], ["u5", 0, 0.98], ["u4", 240, 0.98], ["zirve", 120, 0.98]];
        for (var q = 0; q < ust.length; q++) {
            var a2 = ust[q][1] * Math.PI / 180;
            koy(ust[q][0], cx + Math.cos(a2) * Rr * ust[q][2], cy + Math.sin(a2) * Rr * ust[q][2],
                ds + (ust[q][0] === "zirve" ? 4 : 2));
        }
    }
    GOR_ONBELLEK[key] = G;
    return G;
}
```
