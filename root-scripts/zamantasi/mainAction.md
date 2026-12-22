# zamantasi.js — mainAction() (satır 1860)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function mainAction(c, s, st)
{
    if (st.page === "akis") return doFreeze(c, s, st);
    if (st.page === "geri") return startRewind(c, s, st, false);
    if (st.page === "dongu") return doLoop(c, s, st);

    return "";
}
```
