# kilik.js — kayitDurdur() (satır 108)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function kayitDurdur(p)
{
    if (!p) return;

    var st = p.getStates();

    st.setNumber("mh_aktif", 0);
    st.setNumber("mh_kimlik", sayi(st, "mh_kimlik") + 1);

    if (CIKINCA_TEMIZLE) gecmisiTemizle(st);
}
```
