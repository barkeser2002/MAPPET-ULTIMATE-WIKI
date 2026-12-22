# zihintasi.js — birak() (satır 668)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- B\u0130RAK
function birak(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var n = hepsiniBirak(c, p, true);

        mesaj(p, n > 0 ? n + " zihin serbest b\u0131rak\u0131ld\u0131." : "B\u0131rak\u0131lacak bir zihin yok.");
    }
    catch (err) { hataGoster(c, "birak", err); }
}
```
