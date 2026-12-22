# spawnpelerin.js — hataGoster() (satır 98)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satir " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Leetha hatasi @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}
```
