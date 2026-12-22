# athenastore.js — üst seviye kod

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var ALTIN = argb(0xFF, 0xE8B84A);
var ALTIN_ORTA = argb(0xFF, 0xB88A2A);
var ALTIN_KOYU = argb(0xFF, 0x6B4E14);
var CAM = argb(0xFF, 0x3FD0C9);
var ARKA_A = argb(0xF4, 0x0B1226);
var ARKA_B = argb(0xF4, 0x03060F);
// ---------------------------------------------------
//  ÜRÜNLER
//  kat: "Aksesuar" veya "Büyük Model"   renk: ürün vurgu rengi (RGB)
//  url : (isteğe bağlı) net görsel adresi / kaynak yolu
//  morf: (isteğe bağlı) 3D önizleme için morph NBT
// ---------------------------------------------------
var URUNLER = [
    {
        id: "pelerin", ad: "Pelerin", kat: "Aksesuar", renk: 0xC0504D,
        acik: "Omuzlarından dökülen koyu kırmızı pelerin; gizemli ve asil bir duruş.",
        oz: ["Akıcı tasarım", "Koyu kırmızı", "Arkadan şık"],
        url: "", morf: ""
    },
    {
        id: "parlakgoz", ad: "Parlak Göz", kat: "Aksesuar", renk: 0xF2F2C8,
        acik: "Karanlıkta bile parlayan beyaz gözlerle ürkütücü bir bakış.",
        oz: ["Parlayan gözler", "Karanlıkta belirgin", "Etkileyici bakış"],
        url: "", morf: ""
    },
    {
        id: "boynuz", ad: "Boynuz", kat: "Aksesuar", renk: 0xD93A3A,
        acik: "Başına ateşli kırmızı boynuzlar ekler; şeytani ve gösterişli.",
        oz: ["Kırmızı boynuzlar", "Gösterişli", "Şeytani duruş"],
        url: "", morf: ""
    },
    {
        id: "kuyruk", ad: "Hareketli Kuyruk", kat: "Aksesuar", renk: 0xD8E6F2,
        acik: "Arkandan süzülen, hareket ettikçe sallanan akıcı bir kuyruk.",
        oz: ["Hareketli", "Akıcı animasyon", "Uzun kuyruk"],
        url: "", morf: ""
    },
    {
        id: "takmakol", ad: "Takma Kol", kat: "Aksesuar", renk: 0x4FA8FF,
```
