# codemanbilgisayar.js — modalTanim() (satır 1854)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](modalTanim.md)

```javascript
    else if (tr === "veri_sifirla") { d.baslik = "Tum veriler sifirlansin mi?"; d.aciklama = "Dosyalar, postalar, cizimler ve ayarlar silinir. Geri alinamaz."; d.onay = "Sifirla"; d.tehlike = true; }
    else if (tr === "kategori_ekle") { d.baslik = "Yeni haber kategorisi"; d.aciklama = "En fazla 16 karakter. Renk addan otomatik secilir."; d.onay = "Ekle"; d.girdi = true; }
    else if (tr === "kategori_sil") { d.baslik = "Kategori silinsin mi?"; d.aciklama = "Haberler silinmez, sadece kategorisiz kalir."; d.onay = "Sil"; d.tehlike = true; }
    else if (tr === "haber_sil") { d.baslik = "Haber silinsin mi?"; d.aciklama = "Herkesin haber listesinden kaldirilir."; d.onay = "Sil"; d.tehlike = true; }
    return d;
}
```
