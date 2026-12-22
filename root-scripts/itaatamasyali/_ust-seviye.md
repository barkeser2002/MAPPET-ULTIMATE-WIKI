# itaatamasyali.js — üst seviye kod

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================
//  ITAAT SCRIPTI - Mappet Script  (v2 - OyuncuAdi ozel)
//  Giris fonksiyonlari: main  (hizli kullanim)  /  panel  (arayuz)
//
//  * SADECE ismi "OyuncuAdi" olan oyuncu kullanabilir (YETKILILER).
//  * main: BAKTIGIN oyuncunun kafasi animasyonla asagi egilir, govde de egilir (Blockbuster pozu).
//          Egik kalir, YERINDEN KIPIRDAYAMAZ. Ayni oyuncuya bakip tekrar calistirinca kalkar.
//          Hicbir yazi / mesaj yok (hedefe bildirim ayardan acilabilir).
//  * SHIFT basili iken main = PANEL acar (SHIFT_PANEL). Ayrica "panel" fonksiyonu da var.
//  * PANEL: kim egik, kac saniyedir, tek tikla kaldir / hepsini kaldir, baktigini egdir,
//           derinlik / hiz / poz / otomatik kalkma / efekt ayarlari, canli onizleme.
//  * YENI MOTOR: tek merkezi dongu (animTick) tum egik oyunculari yonetir; sunucu yeniden
//           baslasa / oyuncu cikip girse bile takili kalmaz (itaatGiris, itaatAcil).
//
//  BAGLANTILAR:  main -> esya sag tik / tus   |   itaatGiris -> oyuncu girisi tetikleyicisi
//                itaatAcil -> yonetici: herkesi hemen kaldirir
//  Script adi Mappet panelinde "itaat" olmali (sonuna .js yazma).
// =====================================================
var YETKILILER = ["oyuncuadi"];   // Scripti kullanabilen isimler (kucuk harf). Bos = herkes. SADECE SAHIBI
var MENZIL = 30;                 // Bakarak secebilecegin en uzak mesafe (blok)
var EGIK_PITCH = 80;             // Kafa ne kadar egilsin (0 = duz, 90 = tam yere bakar)
var EGILME_TICK = 14;            // Kafanin asagi inme suresi (tick, 20 tick = 1 sn)
var KALKMA_TICK = 16;            // Kafanin geri kalkma suresi (tick)
```
