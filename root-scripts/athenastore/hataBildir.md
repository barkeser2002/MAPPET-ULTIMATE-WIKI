# athenastore.js — hataBildir() (satır 230)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataBildir(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send(S + "c[Athena Store hatası @" + yer + "] " + S + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}
```
