# ceo_poster.js — melodi() (satır 139)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// melodi: [[tick, ses, pitch], ...]  (tick = baslangictan itibaren)
function melodi(c, name, notalar)
{
    notalar.forEach(function (n)
    {
        c.scheduleScript(Math.max(1, n[0]), function (cx)
        {
            var pl = cx.getServer().getPlayer(name);
            if (pl) ses(pl, n[1], 1.0, n[2]);
        });
    });
}
```
