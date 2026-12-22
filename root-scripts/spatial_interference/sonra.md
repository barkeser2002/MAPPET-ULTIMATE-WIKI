# spatial_interference.js — sonra() (satır 226)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir kez, "tick" sonra çalıştırır (tick <= 0 ise hemen)
function sonra(c, tick, fn)
{
    tick = Math.round(tick);

    if (tick <= 0)
    {
        try { fn(c); } catch (err) { logla("sonra hata: " + err); }

        return;
    }

    c.scheduleScript(tick, function (e)
    {
        try { fn(e); } catch (err) { logla("sonra hata: " + err); }
    });
}
```
