# spawn.js — loopBaslat() (satır 562)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  DONGU
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("hs_hb", simdi());
    st.setNumber("hs_lt", simdi());

    try { c.scheduleScript("hsTick", 1); } catch (err) { }
}
```
