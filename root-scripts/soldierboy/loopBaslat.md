# soldierboy.js — loopBaslat() (satır 627)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  DONGU
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (dongudeMi(st)) return;

    st.setNumber("sb_hb", simdi());
    st.setNumber("sb_lt", simdi());

    try { c.scheduleScript("sbTick", 1); } catch (err) { }
}
```
