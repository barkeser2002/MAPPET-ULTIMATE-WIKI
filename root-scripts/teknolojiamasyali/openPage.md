# teknolojiamasyali.js — openPage() (satır 1611)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function openPage(c, s, st)
{
    refreshPlayers(c);

    st.owner = s.getName();

    if (st.page === "siber") refreshTargets(c, s, st);

    st.uiOpen = true;
    s.openUI(buildUI(c, s, st));
}
```
