# spatial_interference.js — üst seviye kod

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   4) (İsteğe bağlı) Mappet'in kendi Bölge (Region) özelliğini kullanıyorsan:
//        bolgeGiris -> bölgenin "Giriş" tetikleyicisi
//        bolgeCikis -> bölgenin "Çıkış" tetikleyicisi
//      Bu bölgelerde REGION_VARSAYILAN ayarları uygulanır.
//
//   FONKSİYONLAR
//   main            Yönetim panelini açar (yetkililer)
//   baslat          Sistemi (döngüyü) çalıştırır; giriş tetikleyicisine bağla
//   bolgeGiris/Cikis Mappet Region tetikleyicileri için
//   siDurdur        ACİL DURDURMA: tüm efektleri keser, ekranları kapatır
//   parazitAyari    Oyuncunun kendi "hafif mod"unu açıp kapatır (ışığa duyarlılık)
//                   -> oyuncu komutuna bağlanabilir
//
//   SAĞLIK NOTU: Ekran parazitleri kısa, hızlı değişen görüntüler içerir. Işığa
//   duyarlı oyuncular için "parazitAyari" ile ekran efekti kapatılabilir; sunucu
//   genelinde HAFIF_MOD ve UI_PARAZIT ayarlarını kullanabilirsin.
// =====================================================================
// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var YETKILILER = ["oyuncuadi"];         // Yönetim paneline erişenler (büyük/küçük harf fark etmez)
var UI_PARAZIT = true;              // Tam ekran parazit (UI) efekti açık mı? Kapalıysa sadece ses/kod/titreme
var HAFIF_MOD = false;              // true: ekran efektleri daha sönük ve daha yavaş
var ADIM_TICK = 4;                  // Konum kontrol sıklığı (tick). 4 = saniyede 5 kez
var MAKS_BOLGE = 40;
var LOG = true;
// Mappet Region tetikleyicileri için varsayılan ayarlar
var REGION_VARSAYILAN = {
```
