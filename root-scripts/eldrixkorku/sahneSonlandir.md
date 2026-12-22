# eldrixkorku.js — sahneSonlandir() (satır 2282)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahneSonlandir(hh)
{
    var st = hh.getStates();

    st.setNumber(K_KILIT, 0);
    st.setNumber(K_SAHNE_ACIK, 0);

    try { hh.closeUI(); } catch (err) {}
}
```
