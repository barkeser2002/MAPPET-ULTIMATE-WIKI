# test.js — setStr() (satır 345)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function setStr(k, v) {
    try {
        if (!SUNUCU) return;
        k = String(k);
        var s = String(v === null || v === undefined ? "" : v);
        var eski = 0;
        try { eski = Math.floor(Number(SUNUCU.getNumber(k + "__n"))); } catch (e) { eski = 0; }

        if (!s) {
            try { SUNUCU.reset(k); } catch (e0) {}
            try { SUNUCU.reset(k + "__n"); } catch (e1) {}
            for (var j = 0; j < eski; j++) {
                try { SUNUCU.reset(k + "__" + j); } catch (e2) {}
            }
            return;
        }

        var n = Math.ceil(s.length / CHUNK);
        for (var i = 0; i < n; i++) {
            SUNUCU.setString(k + "__" + i, s.substring(i * CHUNK, (i + 1) * CHUNK));
        }
        SUNUCU.setNumber(k + "__n", n);
        for (var r = n; r < eski; r++) {
            try { SUNUCU.reset(k + "__" + r); } catch (e3) {}
        }
    } catch (e) {}
}
```
