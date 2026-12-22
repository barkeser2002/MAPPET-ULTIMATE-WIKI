# kilik.js — kayitBaslat() (satır 92)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  Bir oyuncu icin kaydi baslat (eski dongusu varsa yenisi onu bitirir)
// ---------------------------------------------------
function kayitBaslat(c, p)
{
    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var kimlik = sayi(st, "mh_kimlik") + 1;

    st.setNumber("mh_kimlik", kimlik);
    st.setNumber("mh_aktif", 1);

    gecmisiTemizle(st);
    st.setNumber("mh_silme", Date.now());

    dongu(c, String(p.getName()), kimlik);
}
```
