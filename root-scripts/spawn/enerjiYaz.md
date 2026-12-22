# spawn.js — enerjiYaz() (satır 249)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiYaz(st, e)
{
    st.setNumber("hs_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("hs_et", simdi());
}
```
