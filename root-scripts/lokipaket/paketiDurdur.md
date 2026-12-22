# lokipaket.js — paketiDurdur() (satır 1280)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function paketiDurdur(c, p)
{
    var st = p.getStates();
    var orijinal = String(st.getString(K_ORIJ));

    st.setNumber(K_AKTIF, 0);
    st.add(K_LOOP, 1);

    if (orijinal !== "" && orijinal !== "null" && orijinal !== "undefined") morphUygula(p, orijinal);

    st.setString(K_ORIJ, "");
    st.setString(K_ANIM, "");
    bildir(p, "§c[Loki] Animasyon paketi kapandi, eski karakterine donuldu.");
}
```
