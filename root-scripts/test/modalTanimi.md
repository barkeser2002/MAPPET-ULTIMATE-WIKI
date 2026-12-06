# test.js — modalTanimi() (satır 2447)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](modalTanimi-2.md)

```javascript
function modalTanimi(st) {
    var d = {
        baslik: "Onay",
        aciklama: "",
        onay: "Tamam",
        input: modalInputVar(st),
        tur: false,
        tehlike: false
    };

    if (st.modal === "file_new") {
        d.baslik = "Yeni Olustur";
        d.aciklama = "Olusturulacak ogenin adini yaz ve turunu sec.";
        d.onay = "Olustur";
        d.tur = true;
    } else if (st.modal === "file_rename") {
        d.baslik = "Yeniden Adlandir";
        d.aciklama = "Dosya veya klasor icin yeni bir ad yaz.";
        d.onay = "Kaydet";
    } else if (st.modal === "file_del") {
        d.baslik = "Silme Onayi";
        d.aciklama = "Bu oge kalici olarak silinecek. Klasorler icindekilerle birlikte silinir.";
        d.onay = "Sil";
        d.tehlike = true;
    } else if (st.modal === "galeri_rename") {
        d.baslik = "Cizimi Adlandir";
        d.aciklama = "Galeride gorunecek yeni adi yaz.";
        d.onay = "Kaydet";
    } else if (st.modal === "galeri_del") {
        d.baslik = "Cizimi Sil";
        d.aciklama = "Bu cizim galeriden ve bagli dosyalardan kalici olarak silinecek.";
        d.onay = "Sil";
        d.tehlike = true;
    } else if (st.modal === "paint_save") {
        d.baslik = "Cizimi Kaydet";
        d.aciklama = "Cizim galeriye ve Resimler klasorune kaydedilecek.";
        d.onay = "Kaydet";
    } else if (st.modal === "paint_clear" || st.modal === "paint_new") {
        d.baslik = "Tuvali Temizle";
        d.aciklama = "Tuvaldeki tum cizim silinecek. Geri Al ile kurtarabilirsin.";
        d.onay = "Temizle";
        d.tehlike = true;
    } else if (st.modal === "mail_empty") {
        d.baslik = "Copu Bosalt";
        d.aciklama = "Cop kutusundaki tum mailler kalici olarak silinecek.";
        d.onay = "Bosalt";
        d.tehlike = true;
```
