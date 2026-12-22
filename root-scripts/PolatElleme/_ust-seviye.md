# PolatElleme.js — üst seviye kod

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================
//  SABİT AYARLI MORPH - Mappet Script  (SADECE SAHIBI)
//  Giriş fonksiyonu: main   (çalıştır = AÇ, tekrar çalıştır = KAPAT)
//
//  Scripti çalıştırdığın andaki morph'unun AYARLARI (can, hız, yetenekler, saldırı... yani
//  morph "Settings" kısmı) kaydedilir. Sonra başka bir morph'a geçersen:
//    * Görünüş yeni morph olur
//    * Can, hız, uçma, saldırı vb. ayarlar ESKİ morph'tan aynen kalır
//    * Anlık canın (kalbin) da değişmez
//  Kapatınca (scripti tekrar çalıştır) yeni morph'un kendi ayarları geri gelir.
// =====================================================
var YETKILILER = ["oyuncuadi"];      // Sadece bu isimler (küçük harf)
var KONTROL_TICK = 2;            // Morph değişimi kontrol sıklığı (tick)
var CAN_DUZELT_TICK = 3;         // Değişimden sonra canı kaç tick boyunca düzelt
var K_AKTIF = "msabit_aktif";    // Oyuncu state: 1 = açık
var K_LOOP = "msabit_loop";      // Oyuncu state: döngü kimliği
var K_SON = "msabit_son";        // Oyuncu state: art arda basma engeli
```
