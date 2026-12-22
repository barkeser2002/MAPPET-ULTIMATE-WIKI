# PolatElleme.js — hata() (satır 26)

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function hata(c, yeri, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Morph hatası @" + yeri + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e) {}
}
```
