# kaosparcalama.js — loopBaslat() (satır 567)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (simdi() - num(st, "zk_hb", 0) < 3000) return;

    st.setNumber("zk_hb", simdi());

    try { c.scheduleScript("kaosTick", 1); } catch (err) { }
}
```
