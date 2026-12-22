# RuhDegistirmePolat.js — hataGoster() (satır 59)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Takas hatası @" + yer + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}
```
