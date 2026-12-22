# zamankontrol.js — kayitBaslat() (satır 527)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function kayitBaslat(c, sahip)
{
    ctlSet("kayit_aktif", true);
    ctlSet("kayit_sahip", String(sahip.getName()));
    ctlSet("kayit_off", 0);

    if (ctlGet("kayit_dongu", false) !== true || simdi() - ctlGet("kayit_son", 0) > 3000)
    {
        ctlSet("kayit_dongu", true);
        ctlSet("kayit_son", simdi());
        c.scheduleScript("zsKayit", KAYIT_ARALIGI_TICK);
    }
}
```
