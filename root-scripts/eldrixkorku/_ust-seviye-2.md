# eldrixkorku.js — üst seviye kod

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/11 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var S = "\u00a7";               // bölüm işareti (kodlama sorunu olmasın diye)
var K_CFG = "korku_cfg";        // Oyuncu state: panel taslağı (JSON)
var K_KUYRUK = "korku_kuyruk";  // Oyuncu state: zaman çizelgesi (JSON)
var K_MESAJ = "korku_mesaj";    // Oyuncu state: durum satırı
var K_JETON = "korku_jeton_";   // Sunucu state: döngü iptal jetonu (+ oyuncu adı)
var K_KAYIT = "korku_kayit";    // Sunucu state: kayıtlı gösteriler (JSON)
var K_SKIN = "korku_skin";      // Sunucu state: skin kütüphanesi (JSON)
var K_ETKILI = "korku_etkili";  // Sunucu state: halüsinasyon uygulanan oyuncular
var K_KILIT = "korku_kilit";    // Hedef state: ekran kilidinin bitiş zamanı (ms), 0 = kilit yok
var K_SAHNE = "korku_sahne";    // Hedef state: sahne seri numarası
var K_SAHNE_ACIK = "korku_sahne_acik";  // Hedef state: 1 = sahne açık
var K_DONMA = "korku_donma";    // Hedef state: konum kilidi bizden (1) mi
// Panel ölçüleri
var W = 440;
var H = 278;
var CX = 126;                   // sağ içerik alanının sol kenarı
var BY = 56;                    // gövde üst kenarı
var SATIR = 18;                 // kontrol satır aralığı
var CH = 16;                    // kontrol yüksekliği
var MARJ = 16;                  // arka plan parıltısı için taşma payı
var BAR_Y = 230;                // alt çubuk etiket satırı
var BTN_Y = 246;                // alt çubuk düğme satırı
// Yön / hareket / şekil sabitleri
var Y_ON = 0, Y_ARKA = 1, Y_SOL = 2, Y_SAG = 3, Y_UST = 4, Y_ALT = 5, Y_RAST = 6, Y_BAKIS = 7, Y_HALKA = 8;
var HR_SABIT = 0, HR_YAKLASAN = 1, HR_UZAKLASAN = 2, HR_DONEN = 3, HR_TITREYEN = 4, HR_KOVALAYAN = 5, HR_ISINLANAN = 6, HR_YOKOL = 7;
```
