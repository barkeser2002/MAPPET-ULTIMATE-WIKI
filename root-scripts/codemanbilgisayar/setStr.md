# codemanbilgisayar.js — setStr() (satır 355)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function setStr(k, v) {
    try {
        if (!SUNUCU) return;
        k = String(k);
        var s = str(v);
        var eski = 0;
        if (SUNUCU.has(k + "__n")) eski = Math.floor(Number(SUNUCU.getNumber(k + "__n")));
        if (!s) {
            if (SUNUCU.has(k)) SUNUCU.reset(k);
            if (SUNUCU.has(k + "__n")) SUNUCU.reset(k + "__n");
            for (var j = 0; j < eski; j++) SUNUCU.reset(k + "__" + j);
            return;
        }
        if (s.length <= CHUNK && eski === 0) {
            SUNUCU.setString(k, s);
            return;
        }
        if (SUNUCU.has(k)) SUNUCU.reset(k);
        var n = Math.ceil(s.length / CHUNK);
        for (var i = 0; i < n; i++) SUNUCU.setString(k + "__" + i, s.substring(i * CHUNK, (i + 1) * CHUNK));
        SUNUCU.setNumber(k + "__n", n);
        for (var r = n; r < eski; r++) SUNUCU.reset(k + "__" + r);
    } catch (e) {}
}
```
