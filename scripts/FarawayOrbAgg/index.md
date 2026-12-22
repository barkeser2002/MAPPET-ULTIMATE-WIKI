# FarawayOrbAgg.js

[← Master](../../wiki.md) · Ham kod: [FarawayOrbAgg.js](../../raw/SUNUCU-SKR%C4%B0PTLER/FarawayOrbAgg.js)

`farawayorb` kimlikli NPC'yi, 50 blok içinde `FarawayDusman` işareti taşıyan en yakın oyuncuya saldırtır. Uygun oyuncu yoksa hedefi temizler. İşareti [FarawayDusmanUI](../FarawayDusmanUI/index.md) koyar.

**Çalıştırma:** Özne NPC olmalıdır: scripti NPC'nin tekrarlayan (tick) tetikleyicisine bağla. Oyuncuyla çalıştırılırsa hemen çıkar.

**Ayarlar:**

- `farawayorb`: NPC kimliği
- `50`: arama yarıçapı ve yol uzaklığı (blok)
- `setAttackRange(4)`: saldırı menzili

**Dikkat:**

- State sayı olarak yazılmışsa (0 bile olsa) ya da boş metinse oyuncu yine düşman sayılır; işareti kaldırmak için state silinmeli.

Mappet API: `getEntities`

## Parçalar
- [main()](main.md)
- [isFarawayDusman()](isFarawayDusman.md)
