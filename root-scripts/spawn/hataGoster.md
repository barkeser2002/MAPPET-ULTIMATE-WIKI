# spawn.js — hataGoster() (satır 110)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satir " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Necroplasm hatasi @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}
```
