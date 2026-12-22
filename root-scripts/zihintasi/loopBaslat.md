# zihintasi.js — loopBaslat() (satır 754)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("zt_hb", simdi());
    st.setNumber("zt_lt", simdi());

    try { c.scheduleScript("zihinTick", 1); } catch (err) { }
}
```
