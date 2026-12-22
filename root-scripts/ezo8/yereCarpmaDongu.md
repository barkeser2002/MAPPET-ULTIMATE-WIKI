# ezo8.js — yereCarpmaDongu() (satır 790)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function yereCarpmaDongu(c, x, y, z, tick) {
    yereCarpma(c.getWorld(), x, y, z, tick);

    if (tick < 5) {
        c.scheduleScript(1, function (ctx) {
            yereCarpmaDongu(ctx, x, y, z, tick + 1);
        });
    }
}
```
