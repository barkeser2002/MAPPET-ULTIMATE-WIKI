# sandikbypolat.js — isikSutunu() (satır 200)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function isikSutunu(c, sayac)
{
    if (sayac >= AYAR.efektSuresi) return;

    var x = c.getValue("sx");
    var y = c.getValue("sy");
    var z = c.getValue("sz");

    c.executeCommand("/particle endRod " + x + " " + (y + 0.2) + " " + z +
        " 0.15 0.05 0.15 0.01 4");

    c.scheduleScript(4, function (ctx) { isikSutunu(ctx, sayac + 4); });
}
```
