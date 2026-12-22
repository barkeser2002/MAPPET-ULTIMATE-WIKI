# teknolojiamasyali.js — mainAction() (satır 1636)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function mainAction(c, s, st)
{
    if (st.page === "tara") return doHack(c, s, st);
    if (st.page === "sistem") return doToggle(c, s, st);
    if (st.page === "robot") return setRobotModeAll(c, s, st, "attack", "Saldırı emri verildi");
    if (st.page === "siber") return doGlitch(c, s, st);

    return "";
}
```
