# uzaytasi.js — donguBaslat() (satır 1128)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ETKİ DÖNGÜSÜ (portal + kuyu + kafes, 2 tick'te bir)
// =====================================================================
function donguBaslat(c)
{
    if (ctlGet("dongu", false) !== true || simdi() - ctlGet("dongu_son", 0) > 3000)
    {
        ctlSet("dongu", true);
        ctlSet("dongu_son", simdi());
        c.scheduleScript("uzDongu", 2);
    }
}
```
