# codemanbilgisayar.js — varsayilanDosyalar() (satır 540)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  DOSYALAR
// =====================================================================
function varsayilanDosyalar(ad) {
    var n = nowMs();
    return [
        { id: "dir_belgeler", tur: "folder", ad: "Belgeler", parent: "", icerik: "", ts: n - 7000 },
        { id: "dir_resimler", tur: "folder", ad: "Resimler", parent: "", icerik: "", ts: n - 6000 },
        { id: "dir_indir", tur: "folder", ad: "Indirilenler", parent: "", icerik: "", ts: n - 5500 },
        { id: "dir_sistem", tur: "folder", ad: "Sistem", parent: "", icerik: "", ts: n - 5000 },
        { id: "txt_hosgeldin", tur: "txt", ad: "beni_oku.txt", parent: "", ts: n - 4000,
          icerik: "AthenaOS 3'e hos geldin, " + ad + "!\n\nPosta ile oyunculara mail, dosya eki ve esya (kargo) gonderebilirsin.\nDosyalar'da belge yaz, Cizim'de resim yap, Galeri'den paylas.\n\nIpucu: Sag tik masaustunde hizli menuyu acar." },
        { id: "txt_sistem", tur: "txt", ad: "surum.txt", parent: "dir_sistem", ts: n - 1000,
          icerik: "AthenaOS " + CONFIG.surum + "\nMappet 1.12.2 / Nashorn" }
    ];
}
```
