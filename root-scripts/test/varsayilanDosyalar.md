# test.js — varsayilanDosyalar() (satır 488)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function varsayilanDosyalar() {
    var t = tarihStr();
    var n = nowMs();
    return [
        { id: "dir_belgeler", tur: "folder", ad: "Belgeler", parent: "", icerik: "", tarih: t, ts: n - 7000 },
        { id: "dir_resimler", tur: "folder", ad: "Resimler", parent: "", icerik: "", tarih: t, ts: n - 6000 },
        { id: "dir_sistem", tur: "folder", ad: "Sistem", parent: "", icerik: "", tarih: t, ts: n - 5000 },
        { id: "txt_hosgeldin", tur: "txt", ad: "hosgeldin.txt", parent: "", icerik: "EzoicOS'a hos geldin!\n\nBu bilgisayar senin kisisel RP cihazin.\nPosta, Dosyalar, Cizim, Galeri ve Haberler uygulamalarini kullanabilirsin.\n\nIyi rol yapmalar!", tarih: t, ts: n - 4000 },
        { id: "txt_notlar", tur: "txt", ad: "notlar.txt", parent: "dir_belgeler", icerik: "Ilk notum:\n- Sehirde yeni bir is ariyorum.\n- Belediye binasina ugrayacagim.\n- Aksam limanda bulusma var.", tarih: t, ts: n - 3000 },
        { id: "belge_kimlik", tur: "belge", ad: "kimlik.belge", parent: "dir_belgeler", icerik: "RP KIMLIK KAYDI\n\nAd: -\nSoyad: -\nMeslek: -\nSehir: -\n\nBu belgeyi duzenleyerek kendi kimlik bilgilerini yazabilirsin.", tarih: t, ts: n - 2000 },
        { id: "txt_sistem", tur: "txt", ad: "sistem.txt", parent: "dir_sistem", icerik: "EzoicOS v2.0\nMappet 1.12.2\n\nBilgisayar menusu basariyla kuruldu.\nHaber eklemek icin haberEkle(c) fonksiyonunu kullan.", tarih: t, ts: n - 1000 }
    ];
}
```
