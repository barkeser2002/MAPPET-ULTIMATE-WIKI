# codemanbilgisayar.js — modalHedef() (satır 1874)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function modalHedef(p, st) {
    var m = st.modal || {};
    if (m.tur === "dosya_ad" || m.tur === "dosya_sil") { var f = dosyaBul(dosyalarAl(p), m.id); return f ? f.ad : ""; }
    if (m.tur === "galeri_ad" || m.tur === "galeri_sil") { var g = galeriBul(galeriAl(p), m.id); return g ? g.ad : ""; }
    if (m.tur === "dosya_yeni") return "Konum: " + dosyaYolStr(dosyalarAl(p), st.dk);
    if (m.tur === "posta_kalici" || m.tur === "kargo_iade") { var ml = mailBul(benimKutu(p), m.id); return ml ? ml.konu : ""; }
    if (m.tur === "kategori_sil") return m.id;
    if (m.tur === "haber_sil") { var hb = haberleriAl(); for (var i = 0; i < hb.length; i++) if (hb[i].id === m.id) return hb[i].baslik; }
    return "";
}
```
