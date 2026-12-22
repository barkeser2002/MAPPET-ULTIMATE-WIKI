# amasyalimentalhistory.js — mhKes() (satır 1175)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhKes(c)
{
    try
    {
        var op = c.getSubject();

        if (op !== null && op !== undefined && op.isPlayer()) kes(c, op, "Bağlantı kesildi.");
    }
    catch (err) { hataGoster(c, "kes", err); }
}
```
