# simbiyotkubbe.js — loopBaslat() (satır 357)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c)
{
    var st = ST(c);

    if (simdi() - num(st, "kb.hb", 0) < 3000) return;

    st.setNumber("kb.hb", simdi());

    try { c.scheduleScript("kubbeTick", 2); } catch (err) { }
}
```
