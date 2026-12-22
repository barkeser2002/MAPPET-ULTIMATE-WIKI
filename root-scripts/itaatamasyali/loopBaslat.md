# itaatamasyali.js — loopBaslat() (satır 507)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  MERKEZI DONGU: tum egik oyuncular tek yerden yonetilir
// ---------------------------------------------------
function loopBaslat(c)
{
    var st = srv(c);

    if (simdi() - sn(st, "itaat.hb", 0) < 3000) return;

    st.setNumber("itaat.hb", simdi());

    try { c.scheduleScript("animTick", 1); } catch (e) {}
}
```
