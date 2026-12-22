# IstanbulBeyefendisi.js — paketiDurdur() (satır 1414)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function paketiDurdur(c, p)
{
    var st = p.getStates();
    var orijinal = String(st.getString(K_ORIJ));

    st.setNumber(K_AKTIF, 0);
    st.add(K_LOOP, 1);

    if (orijinal !== "" && orijinal !== "null" && orijinal !== "undefined") morphUygula(p, orijinal);

    st.setString(K_ORIJ, "");
    p.send("\u00a7e[Beyefendi] Paket kapand\u0131, eski karakterine d\u00f6n\u00fcld\u00fc.");
}
```
