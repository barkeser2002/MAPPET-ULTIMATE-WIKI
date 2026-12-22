# eldrixkorku.js — sonra() (satır 204)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir kez, "tick" sonra çalıştırır (tick <= 0 ise hemen).
function sonra(c, tick, fn)
{
    tick = Math.round(tick);

    if (tick <= 0)
    {
        fn(c);

        return;
    }

    c.scheduleScript(tick, function (e)
    {
        try { fn(e); } catch (err) { hataBildir(e, "zamanlayıcı", err); }
    });
}
```
