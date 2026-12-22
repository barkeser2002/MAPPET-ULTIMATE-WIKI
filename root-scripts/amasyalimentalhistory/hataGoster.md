# amasyalimentalhistory.js — hataGoster() (satır 227)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer2, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Mental History hatası @" + yer2 + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}
```
