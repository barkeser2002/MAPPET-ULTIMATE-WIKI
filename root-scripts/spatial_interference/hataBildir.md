# spatial_interference.js — hataBildir() (satır 149)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataBildir(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send(S + "c[Spatial Interference hatası @" + yer + "] " + S + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}

    logla("HATA @" + yer + ": " + err);
}
```
