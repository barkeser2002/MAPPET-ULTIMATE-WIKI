# codemanbilgisayar.js — dosyaSec() (satır 3593)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  DOSYALAR
// =====================================================================
function dosyaSec(p, st, f) {
    // onceki belgede kaydedilmemis degisiklik varsa kaydet
    if (st.dtaslak && st.dtaslak.id !== (f ? f.id : "")) {
        var arr = dosyalarAl(p), eski = dosyaBul(arr, st.dtaslak.id);
        if (eski && eski.icerik !== st.dtaslak.icerik) { eski.icerik = st.dtaslak.icerik; eski.ts = nowMs(); dosyalarYaz(p, arr); }
    }
    st.dsec = f ? f.id : "";
    if (f && (f.tur === "txt" || f.tur === "belge")) { st.dtaslak = { id: f.id, icerik: f.icerik }; tbKoy(st, "tb_dosya", f.icerik); }
    else st.dtaslak = null;
}
```
