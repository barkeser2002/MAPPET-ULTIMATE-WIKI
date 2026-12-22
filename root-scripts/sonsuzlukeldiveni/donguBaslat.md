# sonsuzlukeldiveni.js — donguBaslat() (satır 474)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc (sinematik)
// ---------------------------------------------------------------------
function donguBaslat(c)
{
    var st = ST(c);

    if (simdi() - num(st, "ts.hb", 0) < 3000) return;

    st.setNumber("ts.hb", simdi());

    try { c.scheduleScript("tozTick", 1); } catch (err) { }
}
```
