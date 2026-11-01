# klon_siluet.js — customNbt() (satır 723)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function customNbt(st)
{
    try { var s = st.getString(ST_KILIK); return s ? String(s) : ""; }
    catch (e) { return ""; }
}
```
