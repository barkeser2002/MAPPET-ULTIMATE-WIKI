# amasyalienerjiisini.js — hataGoster() (satır 94)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Energy Beam hatas\u0131 @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}
```
