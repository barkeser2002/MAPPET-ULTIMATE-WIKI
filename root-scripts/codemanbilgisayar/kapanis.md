# codemanbilgisayar.js — kapanis() (satır 4503)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kapanis(p, st) {
    st.acik = false;
    st.ovl = "";
    // yarim kalan postayi taslaga kaydet
    try {
        if (st.yaz && (trim(st.yaz.icerik) || trim(st.yaz.konu))) {
            taslakKaydet(p, st);
            st.yaz = null;
            aksiyonBar(p, "§7Yazdigin posta taslaklara kaydedildi.");
        }
    } catch (e) {}
    durumYaz(p, st);
}
```
