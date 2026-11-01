# ezoickalkan.js — üst seviye kod

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  EZOBE YETENEKLERI (KALKAN & KARA DELIK)
// =====================================================================

// --- AYARLAR (CONFIG) ---
var CONFIG = {
    // 1) Kalkan Ayarları
    kalkan_yaricap: 2.0,           // Kalkanın büyüklüğü (eski: 3.0)
    kalkan_itme_gucu: 10.0,         // Normal canavarları ve oyuncuları itme gücü
    kalkan_mermi_itme_gucu: 100.0,   // Oklara ve mermilere uygulanacak ters güç
    kalkan_mermi_algilama: 100.0,    // Okları ne kadar uzaktan algılayıp geri sekeceği

    // 2) Kara Delik Ayarları
    karadelik_menzil: 50.0,        // Lazerin gideceği en uzak mesafe
    karadelik_sure_saniye: 10,     // Karadeliğin açık kalma süresi (10 saniye)
    karadelik_cekim_gucu: 3.8,     // İçine çekme gücü
    karadelik_cekim_alani: 10.0,   // Hangi mesafeden itibaren varlıkları çekmeye başlayacağı (10 blok)
    karadelik_yok_etme_capi: 10.0, // Etrafındaki blokları yutma çapı (10 blok)
    karadelik_tetikleme_mesafe: 2.5 // Çekilen kişi bu mesafeye gelince komut çalışır
};
// -------------------------

// =====================================================================
//  KALKAN YETENEĞİ
//  Kullanım: "skills" scriptini "kalkan" fonksiyonu ile çalıştır.
// =====================================================================




// =====================================================================
//  KARA DELİK YETENEĞİ
// =====================================================================
```
