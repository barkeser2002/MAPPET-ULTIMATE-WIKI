# spawnpelerin.js — loopBaslat() (satır 577)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  DONGU
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("lt_hb", simdi());
    st.setNumber("lt_lt", simdi());

    try { c.scheduleScript("leTick", 1); } catch (err) { }
}
```
