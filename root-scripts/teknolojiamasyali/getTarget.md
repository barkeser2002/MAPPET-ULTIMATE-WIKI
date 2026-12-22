# teknolojiamasyali.js — getTarget() (satır 988)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function getTarget(c, s, st)
{
    if (st.sel)
    {
        var e = st.sel.player ? PL[st.sel.name] : st.sel.e;

        if (e !== undefined && e !== null && (st.sel.player || e.getHp() > 0)) return e;
    }

    return rayEntity(c, s, st);
}
```
