# simbiyort.js — tick() (satır 444)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function tick(c)
{
    var keys = Object.keys(bonds);

    for (var i = 0; i < keys.length; i++) step(c, keys[i], bonds[keys[i]]);

    if (Object.keys(bonds).length > 0) c.scheduleScript("tick", TICK);
    else looping = false;
}
```
