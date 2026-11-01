# ezoic_radyasyon.js — üst seviye kod

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  EZOIC RADYASYON — 5 ability'lik unified script (Mappet 1.12.2)
// =====================================================================
//  Hepsi 3 saniyelik (60 tick) shared CHARGING ile başlar.
//
//   1) blast   — 30 blok AOE radyasyon patlaması, herkesi push,
//                etkilenen herkese "mp event trigger @s ezodm" çalışır.
//   2) beam    — Bakış yönüne 30 blok ilerleyen mermi, hedefte patlar,
//                etkilenen herkese "ezodm" çalışır.
//   3) slam    — Yere vurma dalgası. Önce "ezoanim" çalışır (oyuncu kendi
//                morphunu/animasyonunu event içinde yapar), 15 tick sonra
//                radyasyon dalgası dışa yayılır. Vurulanlara "ezodm2".
//   4) shield  — 10 saniye yansıtıcı kalkan. Önce "ezoanim2" çalışır.
//                Kalkan süresince:
//                  • states.ezo_shield = 1 (kendi damage event'in
//                    bu flag'i okuyup hasarı geri vermeli)
//                  • yakındaki düşmanlar otomatik geri itilir
//                  • bbgun/arrow vb. yaklaşan projectile'lar tersine döner
//   5) speed   — 10 saniye boyunca süper hız + zıplama + iz partikülleri.
//
//  KURALLAR:
//   • Partikül animasyonları yoğun kısmı 15 blok yarıçapında — sunucu
//     çökmesin diye dış halka seyrek tutuldu.
//   • Patlayan bloklar ~4 saniye sonra otomatik geri yüklenir.
//   • "Ezoic" adlı oyuncu hiçbir push/event/damage etkisi almaz.
//
//  KURULUM (Mappet GUI):
//   • Bu dosyayı "ezoic_radyasyon" adıyla kaydet.
```
