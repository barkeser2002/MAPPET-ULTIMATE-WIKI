# uzaytasi.js — hataGoster() (satır 112)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Uzay Taşı hatası @" + yer + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}
```
