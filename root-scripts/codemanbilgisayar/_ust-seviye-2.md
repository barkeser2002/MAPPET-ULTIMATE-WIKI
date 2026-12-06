# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/12 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   - Arayuz durumu (acik uygulama, secimler, taslak yazilar) bellekte
//     (mappet.get/set) tutulur; state_changed olayi uretmez.
//   - Ekran olcusu ilk tiklamada olculur ve pencere ekrana gore boyutlanir
//     (telefon 20:9, PC 16:9, GUI olcegi 2/3/4/Oto).
//   - Script ES5'tir; let/const/arrow/template literal kullanilmaz.
// =====================================================================

var CONFIG = {
    surum: "3.0",
    // Posta
    maxMail: 90,            // kutu basina toplam mail
    maxGovde: 2500,         // mail govdesi karakter siniri
    maxAlici: 6,            // ayni anda en fazla alici
    gonderBekleme: 3000,    // iki gonderim arasi ms
    dakikaLimit: 8,         // 60 sn icinde en fazla gonderim
    kargo: true,            // elindeki esyayi postayla gonderme
    ekMaxKarakter: 6000,    // dosya eki boyutu
    // Dosyalar / cizim
    maxDosya: 150,
    maxGaleri: 30,
    maxUndo: 15,
    tuvalW: 32,
    tuvalH: 20,
    // Haberler
    maxHaber: 60,
    maxKategori: 12,         // en fazla haber kategorisi
    // YONETICILER: haber yazma/silme ve kategori ekleme/silme yetkisi.
    // OP olmak yetmez; yoneticiler sadece buradan veya komutla belirlenir.
    // Ornek: yetkililer: ["OyuncuAdi", "BaskaOyuncu"],
    // Script'e dokunmadan da eklenebilir: yetkiliEkle / yetkiliSil komutlari.
    yetkililer: [],
    // Ekran
    minW: 400, minH: 236,
    maxW: 760, maxH: 470,
    varsayilanEkran: [480, 270]
};

// MC varsayilan fontunun karakter genislikleri (ASCII 32..126, ascii.png'den)
var FONT_W = "42566663555626266666666666225656766666666466666666666666666464663666665662653666666646666665257";

// 32 renkli cizim paleti (indeks -> "0".."v")
var PALET = [
```
