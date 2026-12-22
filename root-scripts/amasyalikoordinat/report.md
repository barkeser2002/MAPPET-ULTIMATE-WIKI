# amasyalikoordinat.js — report() (satır 529)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
function report(c, where, err) {
    try {
        mappet.getLogger().warning("[KoordinatBul] HATA @" + where + ": " + err);
    } catch (e1) {
    }

    try {
        var line = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Koordinat Bul hatası @" + where + "] §f" + String(err && err.message ? err.message : err) + line);
    } catch (e2) {
    }
}
```
