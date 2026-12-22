# RadrasyonPatlamasiPolat.js — hata() (satır 108)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function hata(c, yeri, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Patlama hatası @" + yeri + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e) {}
}
```
