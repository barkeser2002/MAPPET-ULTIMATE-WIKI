# spawnpelerin.js — enerjiYaz() (satır 222)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiYaz(st, e)
{
    st.setNumber("lt_e", clamp(e, 0, AYAR.enerjiMax));
    st.setNumber("lt_et", simdi());
}
```
