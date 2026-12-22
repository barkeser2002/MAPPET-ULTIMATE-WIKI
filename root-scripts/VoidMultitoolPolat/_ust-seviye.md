# VoidMultitoolPolat.js — üst seviye kod

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================
//  MODEL BLOK TAKİBİ - Mappet Script (v4)
//  Giriş fonksiyonu: main
//
//  * Scripti çalıştıran kişi otomatik GM3 (spectator) olur ve MORPH olur (pearlstudios:fallen)
//  * Bulunduğu yere artık KUM yerine blockbuster:model bloğu (fallen morph'lu) konur
//  * Blok kırılırsa (mesaj yok) script sessizce bekler
//  * Kum, kırıldıktan sonra tekrar konulunca - AYNI YERE ya da BAŞKA
//    BİR YERE - scripti çalıştıran kişi o bloğun koordinatına,
//    script başındaki bakış yönüyle otomatik IŞINLANIR
//  * Blok yere konunca blok (NBT) SİLİNİR; kişi eski oyun moduna döner, morph'u kalır
//  * Kişi yanarsa (çakmak vb.) ESKİ MORPH'una geri döner
//  * Blok yere konup ışınlanma olunca takip OTOMATİK kapanır (scripti tekrar çalıştırarak kapatılamaz)
//  * Başlangıçta oyuncu bloğun ÜSTÜNE alınır, böylece kamera blok içinde kalıp ekran siyah olmaz
//
//  Ek bir kurulum GEREKMEZ: başka yere konan kum, diğer oyuncuların
//  baktığı bölgedeki blok değişimlerini izleyerek algılanır.
//
//  İSTEĞE BAĞLI (daha kesin algılama): Mappet editöründe global tetikleyici
//  "On Block Placed" -> bu script, fonksiyon adı "kumKonuldu".
//
//  Sorun giderme: DEBUG = true yaparsan script neyi algıladığını sana yazar.
//
//  NOT: Kumun altı boşsa kum düşer. Düşen kum da dünyada yeni konumda
//  durur ama algılanması garanti değildir; kumu zemine/blok üstüne koyun.
// =====================================================
var BLOK_ID = "blockbuster:model";   // Takip edilecek blok (artik kum degil, Blockbuster model blogu)
```
