# zamankontrol.js — hataGoster() (satır 191)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Zaman Kontrol hatası @" + yer + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}
```
