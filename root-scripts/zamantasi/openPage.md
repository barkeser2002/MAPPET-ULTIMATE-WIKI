# zamantasi.js — openPage() (satır 1835)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function openPage(c, s, st)
{
    refreshPlayers(c);

    st.owner = s.getName();

    if (st.page === "geri" || st.page === "dongu") refreshTargets(c, s, st);

    st.uiOpen = true;
    s.openUI(buildUI(c, s, st));
}
```
