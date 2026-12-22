# amasyalienerjiisini.js — hedefTemizle() (satır 331)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefTemizle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        isaretYaz(p.getStates(), []);
        mesaj(p, "T\u00fcm hedefler temizlendi.");
    }
    catch (err) { hataGoster(c, "temizle", err); }
}
```
