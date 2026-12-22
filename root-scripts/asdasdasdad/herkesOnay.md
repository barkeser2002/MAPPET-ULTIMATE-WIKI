# asdasdasdad.js — herkesOnay() (satır 705)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function herkesOnay(st, kimlik) {
    var n = simdi();
    if (Number(st.getNumber("kr_onay")) > n && metin(st.getString("kr_onay_id")) === kimlik) {
        st.setNumber("kr_onay", 0);
        return false;
    }
    st.setNumber("kr_onay", n + AYAR.onayMs);
    st.setString("kr_onay_id", kimlik);
    return true;
}
```
