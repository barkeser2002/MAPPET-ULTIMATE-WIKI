# amasyalienerjiisini.js — enerjiYaz() (satır 213)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiYaz(st, e)
{
    st.setNumber("eb_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("eb_et", simdi());
}
```
