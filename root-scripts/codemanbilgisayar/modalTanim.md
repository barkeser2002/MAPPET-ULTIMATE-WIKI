# codemanbilgisayar.js — modalTanim() (satır 1854)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](modalTanim-2.md)

```javascript
// modal tanimlari
function modalTanim(st) {
    var m = st.modal || {};
    var d = { baslik: "Onay", aciklama: "", onay: "Tamam", girdi: false, tur: false, tehlike: false };
    var tr = m.tur;
    if (tr === "dosya_yeni") { d.baslik = "Yeni olustur"; d.aciklama = "Adini yaz ve turunu sec."; d.onay = "Olustur"; d.girdi = true; d.tur = true; }
    else if (tr === "dosya_ad") { d.baslik = "Yeniden adlandir"; d.aciklama = "Yeni adi yaz."; d.onay = "Kaydet"; d.girdi = true; }
    else if (tr === "dosya_sil") { d.baslik = "Silinsin mi?"; d.aciklama = "Klasorler icindekilerle birlikte kalici silinir."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "galeri_ad") { d.baslik = "Cizimi adlandir"; d.aciklama = "Galeride gorunecek adi yaz."; d.onay = "Kaydet"; d.girdi = true; }
    else if (tr === "galeri_sil") { d.baslik = "Cizim silinsin mi?"; d.aciklama = "Galeriden ve Resimler klasorunden silinir."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "cizim_kaydet") { d.baslik = "Cizimi kaydet"; d.aciklama = "Galeriye ve Resimler klasorune kaydedilir."; d.onay = "Kaydet"; d.girdi = true; }
    else if (tr === "cizim_temizle") { d.baslik = "Tuval temizlensin mi?"; d.aciklama = "Geri Al ile kurtarabilirsin."; d.onay = "Temizle"; d.tehlike = true; }
    else if (tr === "posta_bosalt") { d.baslik = "Cop bosaltilsin mi?"; d.aciklama = "Coptaki tum postalar kalici silinir (bekleyen kargolar haric)."; d.onay = "Bosalt"; d.tehlike = true; }
    else if (tr === "posta_kalici") { d.baslik = "Kalici silinsin mi?"; d.aciklama = "Bu posta geri getirilemez."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "kargo_iade") { d.baslik = "Kargo iade edilsin mi?"; d.aciklama = "Esya gondericiye postayla geri yollanir."; d.onay = "Iade et"; }
```
