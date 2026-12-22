# amasyalienerjiisini.js — ates() (satır 348)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ATE\u015e (lazer)
// ---------------------------------------------------------------------
function ates(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        atesEt(c, p);
    }
    catch (err) { hataGoster(c, "ates", err); }
}
```
