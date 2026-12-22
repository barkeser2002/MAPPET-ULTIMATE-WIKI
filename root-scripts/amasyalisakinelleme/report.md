# amasyalisakinelleme.js — report() (satır 1287)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hata olursa sebebini ve satırı sohbette göster
function report(c, where, err) {
    debugError(err);

    try {
        var line = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Sarı Gözler hatası @" + where + "] §f" + String(err && err.message ? err.message : err) + line);
    } catch (e2) {
    }
}
```
