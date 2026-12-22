# simbiyotkubbe.js — hataGoster() (satır 80)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Kubbe hatas\u0131 @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}
```
