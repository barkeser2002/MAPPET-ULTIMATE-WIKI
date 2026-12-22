# eldrixkorku.js — hataBildir() (satır 175)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataBildir(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send(S + "c[Korku hatası @" + yer + "] " + S + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}
```
