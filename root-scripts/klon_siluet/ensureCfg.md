# klon_siluet.js — ensureCfg() (satır 496)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function ensureCfg(st)
{
    if (st.getNumber("sil_ver") === CFG_VER) return;

    for (var i = 0; i < OPTS.length; i++)  st.setNumber(OPTS[i].st, OPTS[i].def);
    for (var f = 0; f < FLAGS.length; f++) st.setNumber(FLAGS[f].st, 0);

    st.setNumber(ST_PART, 0);
    st.setNumber(ST_MODE, 0);
    st.setNumber("sil_ver", CFG_VER);

    try { st.setString(ST_KILIK, ""); } catch (e) {}
}
```
