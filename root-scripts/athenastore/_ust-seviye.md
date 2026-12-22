# athenastore.js — üst seviye kod

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   ATHENA STORE  -  Aksesuar & Model Mağazası (Mappet Script)
//   Giriş fonksiyonu: main
//
//   KURULUM
//   1) Mappet Dashboard > Scripts bölümünde "athena_store" adında yeni bir
//      script aç (sonuna .js yazma) ve bu dosyanın tamamını yapıştır (UTF-8).
//   2) Mağazayı açmak için "main" fonksiyonunu bir komut / item / NPC / tuşa bağla.
//   3) İsteğe bağlı fonksiyonlar:
//        girisBildirimi : "Oyuncu girişi" tetikleyicisine bağla. Satıcı girince
//                         bekleyen talep sayısını söyler.
//        talepler       : Satıcının gelen "fiyat sorma" taleplerini listeler.
//        talepTemizle   : Talep listesini temizler.
//
//   MAĞAZA
//   * Sol listeden ürün seç, sağda büyük görselini ve açıklamasını gör.
//   * Üstteki sekmelerle Aksesuar / Büyük Model / Favoriler arasında gez.
//   * Ürünlerin fiyatı yazmaz. Her yerde şu not görünür:
//       "Fiyat Almak İçin SaticiAdi İle Görüşün"
//   * "SaticiAdi'a Haber Ver" düğmesi, ürünü soran oyuncunun adını satıcıya
//     iletir (çevrimiçiyse anında, değilse talep olarak kaydeder).
//
//   YENİ ÜRÜN / GÖRSEL EKLEME
//   * URUNLER listesine yeni bir satır ekle (id benzersiz olmalı).
//   * Görsel: gömülü piksel görseller en alttaki GORSELLER bölümünde durur.
//     Daha net görünüm için ürüne "url" yazabilirsin: Blockbuster açıksa
//     internet adresi (PNG), ya da kaynak paketi yolu
//     (örn: "athena:textures/store/pelerin.png") kullanılır. Hazır PNG
//     kırpmaları athena_gorseller klasöründe.
```
