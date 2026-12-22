# amasyalienerjiisini.js — isaretle() (satır 289)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function isaretle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        isaretEkle(c, p);
    }
    catch (err) { hataGoster(c, "isaretle", err); }
}
```
