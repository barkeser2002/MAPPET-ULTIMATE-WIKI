# amasyalienerjiisini.js — loopBaslat() (satır 521)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (simdi() - num(st, "eb_hb", 0) < 3000) return;

    st.setNumber("eb_hb", simdi());

    try { c.scheduleScript("enerjiTick", 1); } catch (err) { }
}
```
