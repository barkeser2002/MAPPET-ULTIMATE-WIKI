# amasyalienerjiisini.js — enerjiCikis() (satır 1534)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p !== null && p !== undefined && p.isPlayer()) kalkanKapat(c, p, "");
    }
    catch (err) { hataGoster(c, "cikis", err); }
}
```
