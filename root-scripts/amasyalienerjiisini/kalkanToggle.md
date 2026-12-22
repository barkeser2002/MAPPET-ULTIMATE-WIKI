# amasyalienerjiisini.js — kalkanToggle() (satır 423)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KALKAN
// ---------------------------------------------------------------------
function kalkanToggle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (kalkanDurumu(p.getStates()) === 1) kalkanKapat(c, p, "Enerji kalkan\u0131 kapat\u0131ld\u0131.");
        else kalkanAc(c, p);
    }
    catch (err) { hataGoster(c, "kalkan", err); }
}
```
