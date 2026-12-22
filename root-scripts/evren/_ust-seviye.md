# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/17 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  STRATEJİ MASASI - EVREN HARİTASI  (Mappet script)
//  Athena Roleplay için: birlik kur, bölge fethet, diplomasi yap, savaş ver.
//
//  KURULUM:
//   1) Mappet panelinde "evren_haritasi" adıyla bir script oluştur
//      (sonuna .js yazma) ve bu dosyanın tamamını yapıştır.
//   2) Aşağıdaki CFG.ADMINS listesine yönetim yetkisi olacak oyuncu adlarını yaz.
//   3) "main" fonksiyonunu bir item / komut / tuşa bağla. Harita açılır.
//
//  Tüm veriler Mappet sunucu state'lerinde tutulur (sunucu kapansa da kalır).
//  Türkçe karakterler \u kodlarıyla yazıldı, dosya kodlaması fark etmez.
// =====================================================================
var CFG = {
    SERVER_NAME: "ATHENA ROLEPLAY",
    // Yönetim yetkisi olanlar (büyük/küçük harf önemsiz). BURAYI DOLDUR!
    ADMINS: [],
    SEED: 20260,              // Harita tohumu. Değiştirirsen harita değişir (veriyi sıfırla!)
    MAP_W: 12,
    MAP_H: 8,
    START_GP: 150,            // Yeni kurulan birliğin başlangıç hazinesi (Güç Puanı)
    CLAIM_COST: 40,           // Boş bölge toplama bedeli
    CLAIM_COOLDOWN_MIN: 10,   // İki bölge toplama arası bekleme (dk)
    RECRUIT_COST: 30,         // +10 asker bedeli
    RECRUIT_AMOUNT: 10,
    MAX_TROOPS: 100,          // Bölge başına en fazla asker
    FORT_COST: [60, 120, 200],// Tahkimat 1, 2, 3. seviye bedelleri
    ATTACK_MIN: 10,           // Bir saldırıda en az gönderilecek asker
    RP_WINDOW_MIN: 10,        // Saldırıdan sonra bu süre sadece RP savaşı; sonra otomatik çözüm açılır
```
