# athenaarena2.js — setToast() (satır 1031)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- etkilesim
function setToast(c, p, st, text, col)
{
    st.toast = text;
    st.toastCol = col;
    st.ts = (st.ts || 0) + 1;

    c.setValue("asName", nm(p));
    c.setValue("asTs", String(st.ts));
    c.scheduleScript("athenaToast", 70);
}
```
