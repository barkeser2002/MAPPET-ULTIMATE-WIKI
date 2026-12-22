# ResettingSword1.js — üst seviye kod

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================
//  MORPH GERİ AL (ROLLBACK) - Script 2/2 (Mappet 1.12.2)
//  Giriş fonksiyonu: main
//
//  "Morph Kayıt ve Takip" (Script 1) ile kaydedilen geçmişi GERİYE SARAR.
//  Geçmiş: [1, 2, 3, 4]  (4 = şu anki morph). Script çalışınca oyuncular
//  sırayla  4 -> 3 -> 2 -> 1  morph'larına döner (her adım ADIM_TICK kadar sürer).
//  Her adımda o oyuncunun son kaydı geçmişten silinir, böylece geçmiş de geri sarılır.
//
//  * GERI_MODU = "otomatik": (eski davranış) tek tetiklemede en başa (1) kadar adım adım sarar.
//  * GERI_MODU = "tek"      : her çalıştırışta SADECE BİR adım geri gider (4->3, tekrar çalıştır 3->2 ...).
//  * Geçmişi 2'den az olan (geri gidecek yeri olmayan) oyunculara dokunulmaz.
//  * Sarma sırasında Script 1 o oyuncuları kaydetmez (geçmiş karışmaz).
//
//  * Script SADECE onu çalıştıran oyuncunun morph'unu geri alır, yakındaki/diğer oyunculara dokunmaz.
//
//  Script 1'in state anahtarlarını (mh_*) ve MORPH_YOK değerini kullanır, ikisi AYNI kalmalı.
// =====================================================
var YETKILILER = [];             // Boş = HERKES kullanabilir. Kısıtlamak için isim ekle: ["oyuncuadi"] (küçük harf)
var GERI_MODU = "tek";            // "tek" = her çalıştırışta SADECE 1 morph geri (varsayılan) | "otomatik" = en başa kadar adım adım
var ADIM_TICK = 10;              // Otomatik modda iki adım arası bekleme (tick). 10 = 0.5 sn, 20 = 1 sn
var BILDIR = false;              // (kullanilmiyor) hicbir yazi gonderilmez
var OYUNCUYA_BILDIR = false;     // (kullanilmiyor) hicbir yazi gonderilmez
var MORPH_YOK = "__yok__";       // Script 1 ile AYNI olmalı
```
