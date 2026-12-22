# ezo3.js — carpmaBaslat() (satır 968)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function carpmaBaslat(c, x, y, z, tick) {
    var w = c.getWorld();

    carpmaEfekti(w, x, y, z, tick);

    if (tick < 5) {
        c.scheduleScript(1, function (ctx) {
            carpmaBaslat(ctx, x, y, z, tick + 1);
        });
    }
}
```
