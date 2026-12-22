# zamankontrol.js — motorBaslat() (satır 979)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function motorBaslat(c)
{
    if (ctlGet("motor", false) === true && simdi() - ctlGet("motor_son", 0) < 2000) return;

    ctlSet("motor", true);
    ctlSet("motor_son", simdi());
    c.scheduleScript("zsMotor", 1);
}
```
