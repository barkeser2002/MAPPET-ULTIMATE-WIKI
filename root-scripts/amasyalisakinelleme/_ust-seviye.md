# amasyalisakinelleme.js — üst seviye kod

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  SARI GÖZLER  v2  -  Baktığın canlıyı tamamen felç et
//
//  KURULUM
//   1) Mappet panelinde script adı:  sari_gozler   (sonuna .js yazma)
//   2) Scripti çalıştır (komut / item / tuş) -> GUI açılır.
//   3) (Önerilir) Aşağıdaki fonksiyonları tetikleyicilere bağla:
//        yeBoot    -> "Oyuncu girişi" ve "Sunucu başlangıcı" tetikleyicisi
//                     (sunucu yeniden başlayınca döngüyü geri getirir,
//                      sahipsiz kalan donukları çözer)
//        onAction  -> Güçlerin çalıştığı tetikleyiciler (item kullanma, tuş,
//                     blok kırma/koyma, etkileşim...). Donuk oyuncunun olayını iptal eder.
//        onAttack  -> Hasar / saldırı tetikleyicisi. Saldıran donuksa iptal eder.
//        yeReset   -> Acil durum: herkesi çözer, tüm güçleri kapatır
//                     (c.getServer().executeScript("sari_gozler", "yeReset"))
//
//  NASIL ÇALIŞIR
//   * Güç AKTİF iken baktığın her canlı (oyuncu, NPC, mob) dondurulur:
//       - Konum + kamera kilitlenir, yürüme/uçma hızı 0, zıplayamaz, biniti iner
//       - Hasar veremez (Zayıflık), blok kıramaz (Yorgunluk + Macera modu)
//       - Mob/NPC'lerin yapay zekası kapatılır
//       - Açık GUI'si sürekli kapatılır
//       - "yelloweyes_frozen = 1" state'i yazılır (kendi güç scriptlerin
//         bunu kontrol ederek gücü tamamen kilitleyebilir):
//            if (c.getSubject().getStates().getNumber("yelloweyes_frozen") === 1) { return; }
//   * Güç KAPATILINCA dondurulan herkes eski haline döner.
```
