# zihintasi.js — enerjiYaz() (satır 204)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiYaz(st, e)
{
    st.setNumber("zt_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("zt_et", simdi());
}
```
