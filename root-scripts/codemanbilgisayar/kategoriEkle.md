# codemanbilgisayar.js — kategoriEkle() (satır 798)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// sonuc: { ok, ad } veya { hata }
function kategoriEkle(ad) {
    ad = kategoriDuzelt(ad);
    if (!ad) return { hata: "Kategori adi bos olamaz." };
    if (lk(ad) === "tumu") return { hata: "Bu ad kullanilamaz." };
    var var0 = kategoriVarMi(ad);
    if (var0) return { ok: true, ad: var0, vardi: true };
    var a = kategoriler().slice();
    if (a.length >= CONFIG.maxKategori) return { hata: "En fazla " + CONFIG.maxKategori + " kategori olabilir." };
    a.push(ad);
    kaydet("pc_haber_kat", a);
    ONB["pc_haber_kat#k"] = a;
    return { ok: true, ad: ad };
}
```
